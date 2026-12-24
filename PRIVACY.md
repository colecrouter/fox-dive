# Fox Dive extension privacy policy

Effective December 24, 2026. This policy covers the full and compact Chromium extensions by Cole Crouter.

Opening Fox Dive starts a scan of the current tab. Fox Dive uses the information below only to identify website technologies and explain results to you. Analysis runs on your device. Fox Dive has no accounts, analytics or ads. It does not send scans to the developer or sell user data.

## What a scan reads

On an HTTP or HTTPS page, Fox Dive reads the active tab's address and inspects its main document. It examines markup and attributes, readable stylesheet rules, inline scripts, script addresses and source, resource and navigation timing entries, and selected JavaScript properties. These can include personal information embedded in page content or URLs. Runtime checks return yes or no answers. Fox Dive does not read your browser history database, cookies, saved passwords or typed form values. It does not monitor other tabs in the background.

The popup shows the site host, detections, supporting details, script labels and scan measurements. Script labels can include paths but omit queries and fragments.

## When network requests happen

Fox Dive may request scripts from the HTTPS addresses declared or loaded by the page, even if the page did not run them. It prefers cached copies. The script host may receive your IP address, browser request headers and the script path and query string, which may contain identifiers. These requests omit credentials and referrers and do not follow redirects. Fox Dive parses the returned text without running it. It does not upload page contents or results to a separate analysis service.

Reload & scan is optional. Fox Dive declares Chrome's webRequest permission at installation. Only choosing Reload & scan starts listening for the current tab’s document response and reloads that tab. Save your work first. Chrome makes the page's usual requests, which can include cookies and form resubmission prompts. HTTP pages can use unencrypted connections. Fox Dive checks selected server, framework and cache response headers for the main document and turns them into detection signals. It does not save raw headers, inspect request bodies or keep listening after the scan.

Opening an Official site link visits the publisher in a new tab. The publisher's own privacy practices apply. Fox Dive does not attach the scan report.

## Retention and control

Closing the popup ends the scan and discards the report. Fox Dive keeps no scan history. Chrome may cache script responses independently. You can clear cached files through Chrome's browsing data settings.

The extension saves Compact rows and Reduce motion preferences locally until changed or cleared. Outside incognito mode, it can also store one tab ID and expiry time to explain an interrupted reload. It removes this hint when the scan finishes normally. After interruption the hint is usable for two minutes and is cleared when consumed, overwritten or checked after expiry. It contains no page address or result. Removing the extension clears its local settings and hint.

Fox Dive uses information from Chrome APIs only for this user-facing scan feature. This use complies with the Chrome Web Store User Data Policy, including its Limited Use requirements. It does not use the data for profiling, credit decisions or unrelated purposes.

## Contact

For privacy questions, use the developer contact on the Fox Dive Chrome Web Store listing once published. Please do not send private URLs, scripts, headers or browsing data.
