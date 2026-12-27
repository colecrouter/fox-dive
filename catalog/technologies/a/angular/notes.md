## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/angular.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 1/1 positives and 0/1 controls. One iteration retained every outcome. Confirmed targets changed from 1 to 1. Identifying evidence now includes `angularScope + angularContext`. Angular 19.2.14 rendered an encapsulated component in Chromium. Removing ng-version isolated the scope and context pair. A scoped attribute alone cannot establish the runtime.
