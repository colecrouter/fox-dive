# ASP.NET delivery evidence

Started 2026-12-21 22:19 UTC. New ID. Freeze an inert research draft before installing rules. [Reference](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel/security-considerations).

Local ASP.NET Core on .NET 10 emitted Kestrel by default. Disabling AddServerHeader removed that evidence. Compare classic Web Forms markup with split forms and copied field names. [IIS custom headers](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/httpprotocol/customheaders/) can advertise ASP.NET on static content. Do not identify it by that declaration alone. No live classic runtime tested.

A proxy can replace, remove or forward declarations. No runtime version is reported. Client globals and asset URLs cannot establish the server for the main document.

One iteration on frozen development examples moved from 0/5 to 4/5 positives at Probable. Target controls stayed at 0/7. No added cases. The suppressed declaration remains a miss due to unavailable acquisition. No other observable evidence distinguishes the plain response. The draft lacked rules for the visible declarations and markup. No independent evaluation.

Both IIS examples identified Microsoft IIS. Only the paired [Web Forms state](https://learn.microsoft.com/en-us/archive/msdn-magazine/2003/february/cutting-edge-the-asp-net-view-state) example identified ASP.NET. The selector checks hidden field names within one POST form without inspecting values. Archived markup can outlive the application.

The frozen counts include the suppressed response in [the infrastructure replay](../../../../tests/infrastructure/suppressed.json). The catalogue keeps the detectable inputs.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 4/4 positives and 0/7 controls. [Reference](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.httpruntimesection.enableversionheader). System.Web can disable this field. ASP.NET Core uses different conventions. Reject IIS default X-Powered-By alone. Compare normal, forwarded and absent declarations. Shared proxies can strip or forge headers. No independent deployment validation.

One development pass retained 4/4 positives with 0/7 control activations. Added cases matched 3/3 positives and 0/3 controls. Secondary findings across the set included Caddy, Microsoft IIS.

## Browser coverage review

Started 2026-12-28T00:23:40Z. asp-net 7/7 positives, 0/1 false positives

Reviewed release sources

- https://raw.githubusercontent.com/dotnet/aspnetcore/v9.0.0/src/Antiforgery/src/AntiforgeryOptions.cs
- https://raw.githubusercontent.com/dotnet/aspnetcore/v9.0.0/src/Mvc/Mvc.TagHelpers/src/ValidationMessageTagHelper.cs

Compare Web Forms and Kestrel with headerless MVC and Razor validation. Standalone Blazor and jQuery validation assets do not establish the document server. No approved icon was supplied. Keep the fallback.

[MVC generator](https://raw.githubusercontent.com/dotnet/aspnetcore/v9.0.0/src/Mvc/Mvc.ViewFeatures/src/DefaultHtmlGenerator.cs) and [Razor validation](https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation). The browser handler is a reduced form without delivery headers.

A plain Razor form with only the token is ambiguous. Header suppression removes delivery evidence. Web Forms, MVC-style validation and Kestrel establish no Blazor relationship.

Microsoft IIS is supported by both IIS declarations including the static control. Caddy is supported by the forwarded response. No Blazor finding appeared on the standalone asset replay. Its script path did not identify the document server. No artwork added.

One development iteration retained 7/7 fixed positives with 0/1 fixed control activations. Added 2/2 positives and 0/3 control activations. No fixed regressions, recoveries or new failures. Focused fixtures passed.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/1 positives and 0/1 control hits after 2 exclusions. The [follow-up public sample](../../../../docs/research/fullstack-validation.md#additional-public-application-audit) found Web Forms state on two of three pages with 0/6 control hits. MVC and Kestrel remain unverified.
