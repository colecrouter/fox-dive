# ASP.NET delivery evidence

Started 2026-12-21 22:19 UTC. New ID. Freeze an inert research draft before installing rules. [Reference](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel/security-considerations).

Local ASP.NET Core on .NET 10 emitted Kestrel by default. Disabling AddServerHeader removed that evidence. Compare classic Web Forms markup with split forms and copied field names. [IIS custom headers](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/httpprotocol/customheaders/) can advertise ASP.NET on static content. Do not identify it by that declaration alone. No live classic runtime tested.

A proxy can replace, remove or forward declarations. No runtime version is reported. Client globals and asset URLs cannot establish the server for the main document.

One iteration on frozen development examples moved from 0/5 to 4/5 positives at Probable. Target controls stayed at 0/7. No added cases. The suppressed declaration remains a miss due to unavailable acquisition. No other observable evidence distinguishes the plain response. The draft lacked rules for the visible declarations and markup. No independent evaluation.

Both IIS examples identified Microsoft IIS. Only the paired [Web Forms state](https://learn.microsoft.com/en-us/archive/msdn-magazine/2003/february/cutting-edge-the-asp-net-view-state) example identified ASP.NET. The selector checks hidden field names within one POST form without inspecting values. Archived markup can outlive the application.

The frozen counts include the suppressed response in [the infrastructure replay](../../../../labs/workflow/infrastructure/suppressed.json). The catalogue keeps the detectable inputs.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 4/4 positives and 0/7 controls. [Reference](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.httpruntimesection.enableversionheader). System.Web can disable this field. ASP.NET Core uses different conventions. Reject IIS default X-Powered-By alone. Compare normal, forwarded and absent declarations. Shared proxies can strip or forge headers. No independent deployment validation.

One development pass retained 4/4 positives with 0/7 control activations. Added cases matched 3/3 positives and 0/3 controls. Secondary findings across the set included Caddy, Microsoft IIS.
