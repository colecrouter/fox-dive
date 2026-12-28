# Jakarta Faces

Scope includes JavaServer Faces. The name on a hidden form input distinguishes the state protocol from generic ViewState. No Ajax library is required. A copied whole form can retain the declaration without a working server. Ignore plain text inputs, detached examples, ASP.NET fields and PrimeFaces styling alone.

Maven Central source archives
- [Mojarra 4.0.7](https://repo.maven.apache.org/maven2/org/glassfish/jakarta.faces/4.0.7/jakarta.faces-4.0.7-sources.jar) defines the names in ResponseStateManager and ResourceHandler. ClientSideStateHelper and ServerSideStateHelper emit the field. faces.js defines the Ajax and state APIs.
- [MyFaces 2.3.10](https://repo.maven.apache.org/maven2/org/apache/myfaces/core/myfaces-impl/2.3.10/myfaces-impl-2.3.10-sources.jar) writes the javax field in HtmlResponseStateManager. BaseResourceHandlerSupport shows suffix mapping. The [API jar](https://repo.maven.apache.org/maven2/org/apache/myfaces/core/myfaces-api/2.3.10/myfaces-api-2.3.10.jar) ships META-INF/resources/javax.faces/jsf.js.

Check both resource namespaces, including a component stylesheet or script without the state field and standard libraries left only in timing. A lone ajax object is generic. Pair the request and state methods on one namespace. No implementation, component suite, running backend or version inference.

## Development comparison

Started Mon Dec 28 00:24:30 UTC 2026 at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID with zero existing cases. The compiler requires a source, so the seeded freeze used only html:not(html), an inert selector. All 9 initial misses were missing rules. One scored iteration recovered 9/9 fixed positives from 0/9. All six controls remained clear. No regressions, added cases, new failures or secondary findings. All matches were probable.

Four static positives exercise two non-Ajax forms, a PrimeFaces resource and a stylesheet. Two script timing replays cover different servlet mappings. Three click-driven cases isolate a newly inserted form and each runtime namespace. ASP.NET, detached or editable fields, component styling and an unrelated library stayed clear. The generic faces.ajax.request control activated one supporting signal. It lacked getViewState, so no finding was reported.

In a separate Chromium check with outbound requests blocked, loading Mojarra 4.0.7 faces.js and MyFaces 2.3.10 jsf.js in fresh pages exposed the two expected functions on faces and jsf respectively. No postback was required. The catalog replays are original synthetic inputs. No Java container was available to generate forms or exercise a live PrimeFaces view. Exact names can miss portlet prefixes. A removed custom asset or an application without state, recognizable URLs or the standard Ajax API can escape detection.

The development comparison includes rendered cases and simulated timing. Runtime differences compare click-driven initialization with controls. No live server traffic was captured. The original development recipes simulated initialization. Artwork omitted.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/1 positives and no eligible controls after 2 exclusions. The separate supplemental comparison recorded 3/3 positives and 0/3 control hits.
