# Product direction

The supplied full-size Fox Dive concept places the fox and waves behind the header and lets the scan panel overlap the artwork. Keep live text, controls and results in the foreground. The supplied 1440 × 480 hero has open space on the left and a focal point on the right. The artwork folder also contains extension, web app and Apple icon variants. These assets do not determine which platforms to ship.

## Extension experience

The [popup audit](popup-audit.md) sets the next design priorities. Keep quick lookup in the popup. Use the [Chromium side panel](sidebar.md) to keep results visible while exploring a page. The popup and side panel link to [feedback forms](../README.md#report-a-detection-issue) for missing technologies, incorrect matches, and extension bugs. Users review reports before posting. Ordinary scans have no automatic telemetry.

Revisit dark mode, additional product surfaces, commercial hosting, and telemetry when there is evidence of demand.

## Popup layout

The compact popup displays the [original artwork](../apps/extension/hero.svg) at its full 3:1 aspect ratio. The results panel overlaps the lower snowbank by 20 pixels, leaving the paws visible. The domain and scan controls stay above the scrolling results. Expand a technology for its evidence or open Scan details for timings and files. The summary keeps coverage warnings visible when details are closed.

Start with the extension popup. Keep the CLI and playground available. Revisit other surfaces if the popup proves insufficient. Show populated category sections in one scrolling area, with libraries last. Each sticky heading shows its category’s match count. Show recognizable names and confidence, keep separately detected packages visible, and reserve detailed provenance for debugging. The [Phase 6.2 audit](catalog-lookup-audit.md) proposes lookup tags and reviews the current product groups. The popup uses Confirmed, Likely and Possible for technology matches. Shared code and runtime dependencies use the same labels. [Implementation observations](../apps/extension/README.md#what-the-labels-mean) stay separate.

Treat the illustration as a layout reference. Exact versions, percentage progress and risk badges require separate evidence and definitions. Integration labels should reflect what the scanner can actually observe.
