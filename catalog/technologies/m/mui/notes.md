# Material UI

Reviewed [publisher site](https://mui.com/) and [reference](https://mui.com/material-ui/api/button/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The site uses MuiTypography-root and MuiButtonBase-root. Custom class name generators can hide these. Shared styles and wrappers limit exact attribution.

Icon candidate from the publisher's HTML is [here](https://mui.com/static/favicon.ico). No asset copied or rights assumed.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 4/5 positives and 0/4 control matches. Material UI 9.6.0 Chip and earlier label markup. A generic chip or isolated slot is ambiguous. Compare plain React. https://mui.com/material-ui/api/chip/ Compare component markup against shared framework behavior. No stylesheet alone establishes a mount.

One iteration. On fixed inputs, 5/5 positives and 0/4 controls matched. On added inputs, 2/2 positives and 0/3 controls matched. Related or control detections included React. After initialization in browser.json, runtime changes by case were mounted Chip (0), plain React (0). The rendered markup distinguishes the controls. No new runtime probe emerged.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/mui.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
