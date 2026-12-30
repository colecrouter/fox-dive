# Snowpack

The [Snowpack HMR guide](https://snowpack.vercel.app/guides/hmr) documents the module script that the development server injects and custom servers can declare directly. The selector requires the namespaced path and module script type. The Snowpack project is archived.

Snowpack 3.8.8 served its own HMR client and injected the declaration before the application module. The default production build omits this declaration. Generic ESM, a `web_modules` directory and generic hot-reload script filenames are shared with other tools.

TODO: Test optional production configurations for a Snowpack-owned runtime marker.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/snowpack.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
