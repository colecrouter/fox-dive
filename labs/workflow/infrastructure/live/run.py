"""Launch isolated loopback servers and exercise the built Chromium extension."""
import json
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import tempfile
import time
from contextlib import ExitStack

here = Path(__file__).resolve().parent
cases = []


def launch(command, config=None, **env):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = str(sock.getsockname()[1])
    if config:
        (work / port).write_text(config.replace("@PORT", port))
    child = subprocess.Popen(
        [arg.replace("@PORT", port) for arg in command], cwd=work,
        env={**os.environ, **env}, stdout=log, stderr=log,
    )

    def stop():
        if child.poll() is None:
            child.terminate()
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()

    stack.callback(stop)
    for _ in range(200):
        if child.poll() is not None:
            break
        try:
            with socket.create_connection(("127.0.0.1", int(port)), timeout=1):
                return "http://127.0.0.1:" + port
        except ConnectionRefusedError:
            time.sleep(0.05)
    raise RuntimeError((work / "services.log").read_text()[-1500:])


def case(name, url, *expected, status=200):
    cases.append(dict(name=name, url=url, expected=list(expected), status=status))


with ExitStack() as stack:
    work = Path(stack.enter_context(tempfile.TemporaryDirectory()))
    log = stack.enter_context((work / "services.log").open("w"))
    build = work / "kestrel"
    build.mkdir()
    for filename in ("Program.cs", "kestrel.csproj"):
        shutil.copy(here / filename, build)
    subprocess.run(["dotnet", "build", "--nologo"], cwd=build, stdout=sys.stderr, check=True)
    subprocess.run(["node", here / "pages.mjs"], cwd=work, check=True)
    (work / "index.php").write_text('<?php echo "<main>Directory</main>";')
    (work / "plain.html").write_text("<main>Directory</main>")
    bare = launch(["node", "-e", """
      require("http").createServer((req,res) => {
        res.setHeader("Content-Type", "text/html");
        res.end("<main>Directory</main>");
      }).listen(@PORT,"127.0.0.1")
    """])
    case("node", bare + "/")
    origins = {}
    for version, hide in ((4, "0"), (4, "1"), (5, "0"), (5, "1")):
        express = launch(["node", "-e", """
          const app = require("express" + process.env.MAJOR)();
          if (process.env.HIDE === "1") app.disable("x-powered-by");
          app.get("/", (req,res) => res.send("<main>Directory</main>"));
          app.listen(@PORT, "127.0.0.1");
        """], MAJOR=str(version), HIDE=hide)
        case(f"express-{version}-hide-{hide}", express + "/", "express")
        origins[version, hide] = express
    express5 = origins[5, "0"]
    for expose in ("0", "1"):
        php = launch(["php", "-d", "expose_php=" + expose, "-S", "127.0.0.1:@PORT"])
        case("php-" + expose, php + "/index.php", "php")
        if expose == "1":
            exposed_php = php
    nginx = launch(["nginx", "-p", str(work), "-c", str(work / "@PORT")], f"""
        daemon off; master_process off; pid nginx.pid; error_log stderr;
        events {{}}
        http {{ access_log off; default_type text/html;
          server {{ listen 127.0.0.1:@PORT; root "{work}";
            location = /forward {{ proxy_pass {express5}/; }}
            location = /strip {{ proxy_hide_header X-Powered-By; proxy_pass {express5}/; }}
            location = /php {{ proxy_pass {exposed_php}/index.php; }}
            location = /missing {{ return 404; }}
          }}
        }}
    """)
    case("static-portfolio", nginx + "/codewithsadee.html", "nginx")
    case("static-app-shell", nginx + "/yujisatojr.html", "nginx")
    case("proxy-forward", nginx + "/forward", "nginx", "express")
    case("proxy-strip", nginx + "/strip", "nginx", "express")
    case("proxy-php", nginx + "/php", "nginx", "php")
    case("failed-navigation", nginx + "/missing", "nginx", status=404)
    modules = os.environ.get("APACHE_MODULES", "/usr/lib/apache2/modules")
    for mode in ("Prod", "OS", "Major"):
        httpd = launch(["apache2", "-d", str(work), "-X", "-f", str(work / "@PORT")], f"""
Listen 127.0.0.1:@PORT
ServerName localhost
ServerTokens {mode}
PidFile {work}/@PORT.pid
ErrorLog {work}/apache.log
LoadModule mpm_event_module {modules}/mod_mpm_event.so
LoadModule authz_core_module {modules}/mod_authz_core.so
DocumentRoot "{work}"
<Directory "{work}">
Require all granted
</Directory>
""")
        case("apache-" + mode, httpd + "/plain.html", "apache")
    for hide in ("0", "1"):
        caddy = launch(["caddy", "run", "--config", "@PORT", "--adapter", "caddyfile"],
                       "{\n admin off\n}\nhttp://127.0.0.1:@PORT {\n" +
                       (" header -Server\n" if hide == "1" else "") +
                       " root * " + str(work) + "\n file_server\n}\n",
                       XDG_CONFIG_HOME=str(work), XDG_DATA_HOME=str(work))
        case("caddy-hide-" + hide, caddy + "/plain.html", "caddy")
        kestrel = launch(["dotnet", str(build / "bin/Debug/net10.0/kestrel.dll"), "--urls", "http://127.0.0.1:@PORT"],
                         HIDE=hide)
        case("kestrel-hide-" + hide, kestrel + "/", "asp-net")
    django = launch([sys.executable, str(here / "forms.py"), "@PORT"])
    case("django-admin", django + "/admin/login/", "django")
    case("django-form", django + "/form", "django")
    case("django-plain", django + "/plain", "django")
    subprocess.run(["node", here / "probe.mjs"], input=json.dumps(cases), text=True, check=True)
