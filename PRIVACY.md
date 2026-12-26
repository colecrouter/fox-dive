# Fox Dive extension privacy policy

Effective December 26, 2026. This policy covers the Chromium extension and desktop Firefox preview by Cole Crouter.

Opening the Fox Dive toolbar popup starts a scan of the current tab. In Chromium, choose Scan tab to start a separate scan in the side panel. You can also start by enabling Auto-rescan, which is off by default. Fox Dive uses the information below only to identify website technologies and explain results to you. Analysis runs on your device. Fox Dive has no accounts, analytics or ads. It does not send scans to the developer or sell user data.

## What a scan reads

On an HTTP or HTTPS page, Fox Dive reads the active tab's address and inspects its main document. It examines markup and attributes, readable stylesheet rules, inline scripts, script addresses and source, resource and navigation timing entries, and selected JavaScript properties. These can include personal information embedded in page content or URLs. Runtime checks return yes or no answers. Fox Dive does not read your browser history database, cookies, saved passwords or typed form values. It does not monitor other tabs in the background.

The popup and side panel show the site host, detections, supporting details, script labels and scan measurements. Script labels can include paths but omit queries and fragments.

## When network requests happen

Fox Dive may request scripts from the HTTPS addresses declared or loaded by the page, even if the page did not run them. It prefers cached copies. The script host may receive your IP address, browser request headers and the script path and query string, which may contain identifiers. In Firefox the Origin header may include a browser-assigned extension identifier. These requests omit credentials and referrers and do not follow redirects. Fox Dive parses the returned text without running it. It does not upload page contents or results to a separate analysis service.

Reload & scan is optional. Fox Dive declares the webRequest permission at installation. Only choosing Reload & scan starts listening for the current tab’s document response and reloads that tab. Save your work first. Your browser makes the page's usual requests, which can include cookies and form resubmission prompts. HTTP pages can use unencrypted connections. Fox Dive checks selected server, framework and cache response headers for the main document and turns them into detection signals. It does not save raw headers, inspect request bodies or keep listening after the scan.

In the Firefox preview, ordinary scans require no site grant. Reload & scan checks for existing access. If needed, it asks for permission for the current scheme and hostname across all paths and ports. Declining skips the reload. Firefox grants this access to the extension across tabs, even though the scan targets only the selected tab. Reload scans are unavailable in private Firefox windows.

Opening an Official site link visits the publisher in a new tab. The publisher's own privacy practices apply. Fox Dive does not attach the scan report.

## Optional GitHub reports

Opening a report link visits GitHub in a new tab. The link includes the form name and Fox Dive version. Reporting an incorrect match also includes the selected technology name and its confidence label. GitHub receives these fields in the URL as soon as you open the link, even if you never post. The URL may remain in browser history. Fox Dive does not attach the scanned site address, script names, raw evidence or other matches.

You can edit the fields on GitHub before posting a public issue. Keep private information out of reports. [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies.

## Retention and control

The popup and side panel hold separate reports in memory. Closing the popup ends its scan and discards its report. After a panel scan, Fox Dive keeps the current address in memory to detect navigation and discard outdated results. With Auto-rescan enabled, navigating within the same origin or refreshing the page starts an ordinary scan after loading settles. These scans may request scripts again. They never reload the page or start a response header check. Leaving the origin (scheme, hostname or port) clears the report and pauses Auto-rescan. Opening Fox Dive from the toolbar on that tab restores access. The popup sends the tab ID to the panel so it can check access and resume. Switching tabs, closing the tab or hiding the panel cancels pending work and clears the report. Choose Scan tab to start again. Auto-rescan stays checked until you turn it off or close the panel. The setting is never saved. Fox Dive keeps no scan history. Your browser may cache script responses independently. You can clear cached files through your browser's browsing data settings.

The popup and panel use fixed row sizes and follow the system’s motion preference. Fox Dive ignores any display preferences saved by earlier versions. Outside incognito mode, it can store one tab ID and expiry time to explain an interrupted reload. It removes this hint when the scan finishes normally. After interruption the hint is usable for two minutes and is cleared when consumed, overwritten or checked after expiry. It contains no page address or result. Removing the extension clears its local data.

For Firefox reloads that need a new grant, the extension temporarily stores the site pattern and a pending marker in local extension storage before offering the prompt. It removes the requested access after page inspection or on failure and leaves existing grants alone. A background script handles popup closure and retries interrupted cleanup on startup and via a timer. After approval a two-minute cleanup timer protects against a stalled scan. If the popup closes while the Firefox prompt is unanswered, Fox Dive keeps the pattern until it sees the grant or Firefox restarts. During this interval it can also remove a manually granted permission for that exact pattern. Cleanup can take longer if Firefox is closed or removal fails. You can review and revoke site access in Firefox’s Add-ons Manager.

Fox Dive uses information from Chrome APIs only for this user-facing scan feature. This use complies with the Chrome Web Store User Data Policy, including its Limited Use requirements. It does not use the data for profiling, credit decisions or unrelated purposes.

## Contact

For general privacy questions, visit [Fox Dive issues](https://github.com/colecrouter/fox-dive/issues). Issues are public. Do not post private URLs, scripts, headers or browsing data.
