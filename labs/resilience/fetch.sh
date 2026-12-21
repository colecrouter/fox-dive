#!/bin/sh
# Run in an isolated build environment. Vite loads third-party build configs.
set -eu
cd "$(dirname "$0")/.."
mkdir -p generated/oss
cd generated/oss
for pkg in graphiql@3.8.3 swagger-ui-dist@5.36.0 swagger-editor-dist@4.14.8 redoc@2.1.5 @scalar/api-reference@1.89.0 rrweb-player@2.4.0 @tanstack/query-devtools@5.108.9; do
  npm pack --silent --ignore-scripts "$pkg"
done
build_app() (
  repo=$1
  rev=$2
  name=${repo#*/}
  if [ -d "$name/dist/assets" ] && [ "$(cat "$name.sha")" = "$rev" ]; then exit 0; fi
  mkdir "$name"
  curl -fsSL "https://codeload.github.com/$repo/tar.gz/$rev" -o "$name.tar.gz"
  tar xzf "$name.tar.gz" -C "$name" --strip-components=1
  cd "$name"
  case "$name" in
    playground-macos) npx --yes pnpm@9.15.9 install --frozen-lockfile --ignore-scripts ;;
    slash-admin)
      sed -i 's/open: true/open: false/g' vite.config.ts
      npx --yes pnpm@10.17.1 install --ignore-scripts --frozen-lockfile ;;
    tela) npm ci --ignore-scripts --no-audit --no-fund ;;
  esac
  node_modules/.bin/vite build --sourcemap hidden
  echo "$rev" > "../$name.sha"
)
build_app Renovamen/playground-macos 2c9e82dca487432ad9922ddf9b0a26aadeae81e5
build_app kvnding/slash-admin 63e113c241b2a87f823b14cee2ec2961a8356dbc
build_app heyimjames/tela 7d46c2640c9cbf303676a809f465ae344722508d
