from sys import argv
from wsgiref.simple_server import make_server

import django
from django.conf import settings
from django.core.wsgi import get_wsgi_application
from django.http import HttpResponse
from django.template import RequestContext, Template
from django.urls import path

settings.configure(
    SECRET_KEY="disposable-loopback",
    ROOT_URLCONF=__name__,
    ALLOWED_HOSTS=["127.0.0.1"],
    STATIC_URL="/static/",
    INSTALLED_APPS=["django.contrib." + name for name in ("admin", "auth", "contenttypes", "sessions", "messages")],
    MIDDLEWARE=[
        "django.contrib.sessions.middleware.SessionMiddleware",
        "django.contrib.auth.middleware.AuthenticationMiddleware",
        "django.contrib.messages.middleware.MessageMiddleware",
    ],
    TEMPLATES=[{"BACKEND": "django.template.backends.django.DjangoTemplates", "APP_DIRS": True}],
)
django.setup()
from django.contrib import admin


def form(request):
    template = Template('<form method="post">{% csrf_token %}<button>Save</button></form>')
    return HttpResponse(template.render(RequestContext(request)))


urlpatterns = [
    path("admin/", admin.site.urls),
    path("form", form),
    path("plain", lambda request: HttpResponse("<main>Directory</main>")),
]
make_server("127.0.0.1", int(argv[1]), get_wsgi_application()).serve_forever()
