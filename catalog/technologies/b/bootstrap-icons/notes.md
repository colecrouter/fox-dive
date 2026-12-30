# Bootstrap Icons

The [usage guide](https://icons.getbootstrap.com/usage/) documents the font stylesheet and the [sprite guide](https://icons.getbootstrap.com/sprite/) pairs the `bi` SVG class with a `bootstrap-icons.svg` fragment. The npm 1.13.2 archive contains the two allowlisted stylesheet files and the sprite. The checks cover a declared or observed package CDN stylesheet and both current and legacy SVG reference attributes.

Bootstrap's own stylesheet, generic SVG sprites, and Iconify references to the `bi` collection are controls. A class-only font integration or copied inline SVG can appear without the package. Query strings, inline data URLs and fragment routes can contain a sprite filename without loading that sprite. The selector skips them, so a versioned query or renamed sprite can be missed. A site that deliberately reuses both the filename and class can match.

TODO: Investigate readable self-hosted font CSS for a distinctive combination of font-family and selector evidence.

## Popup icon

Original four-shape grid illustration by Fox Dive, under the repository MIT license. It depicts an icon collection without reusing the Bootstrap framework mark.
