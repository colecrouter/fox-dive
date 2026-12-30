# Piwik PRO Tag Manager

Piwik PRO documents [container installation](https://help.piwik.pro/support/getting-started/install-a-tracking-code/) separately from [Analytics-only installation](https://help.piwik.pro/support/getting-started/no-piwik-pro-tag-manager-install-a-tracking-code/). Its [public support example](https://community.piwik.pro/t/error-caused-by-tracking-script-when-accessing-local-html/147) shows the hosted container origin, script insertion and PPMS setup in one inline bootstrap. The rule looks for those markers together. The Analytics-only `ppms.js` tracker and a collection endpoint alone give no container evidence.

This is lexical declaration evidence. It cannot confirm that the browser loaded the container or that any configured tag ran. TODO: verify request-only coverage with a tenant hostname and full container ID constraint. Check custom domains and alternative bootstrap formats separately.

## Popup icon

Uses the extension’s outline fallback. The [publisher media page](https://piwik.pro/media/) identifies the platform brand. No suitable Tag Manager mark with redistribution terms was identified for the popup.
