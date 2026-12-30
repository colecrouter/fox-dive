# Farm

The [Farm](https://github.com/farm-fe/farm) 2.0.2 development server and production HTML build marked the externally loaded entry with `data-farm-resource="true"`. The filenames differed between modes. The attribute survives before script execution and covers the generated page when the entry declaration remains present. Vite's generic module scripts and Rspack's separate loader marker are controls.

TODO: Test older Farm releases and builds where the HTML plugin is absent. Check whether the generated runtime can be reliably attributed after the entry declaration disappears.

## Popup icon

The popup uses an original letter badge under the project MIT license. The project's artwork was outside this review's redistribution scope.
