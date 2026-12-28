# Spring rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html).

Spring Security 6.5.5 CsrfMetaTagsTag.handleToken emitted the three metadata fields with a synthetic DefaultCsrfToken. Compare the documented two-tag template. A lone _csrf input, a generic header name and a servlet container do not establish Spring. The evidence identifies Spring Security conventions without assuming Spring Boot.

JSESSIONID can originate from a servlet container. No independent session evidence was tested. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../tests/infrastructure/frameworks.json) for coverage limits.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 3/3 positives and 0/5 controls. [ApplicationContextHeaderFilter](https://docs.spring.io/spring-boot/api/java/org/springframework/boot/servlet/filter/ApplicationContextHeaderFilter.html) is optional. Its generic field name cannot reliably establish Spring by presence alone. The default error heading and fallback text can be copied. Test the copied template without reading arbitrary response text.

One development pass retained 3/3 positives with 0/5 control activations. The added control stayed clear. No secondary findings.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/spring.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage review

Started 2026-12-28T00:23:44Z. spring 3/3 positives, 0/4 false positives

Reviewed release sources

- https://raw.githubusercontent.com/spring-projects/spring-security/6.5.5/web/src/main/java/org/springframework/security/web/csrf/CookieCsrfTokenRepository.java
- https://raw.githubusercontent.com/spring-projects/spring-security/6.5.5/taglibs/src/main/java/org/springframework/security/taglibs/csrf/CsrfMetaTagsTag.java

Compare JSP tag output for session and cookie repositories with Thymeleaf templates. A single hidden field or an Angular-compatible header is shared. A copied complete pair remains indistinguishable.

[JSP and Thymeleaf integrations](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html). Inline setup inserts head tags before inspection. The browser recipe simulates output without executing a Java template engine.

Equivalent head tags can be hand-authored. JSP cookie defaults require all three tags because X-XSRF-TOKEN is shared. Thymeleaf hidden fields alone and customized headers are ambiguous.

No secondary findings. A separate unrelated static template with the complete default metadata pair activated springSecurityMeta at Probable. This is an attribution collision if server ownership is the label. The cookie variant requires a third parameter declaration.

One development iteration retained 3/3 fixed positives with 0/4 fixed control activations. Added 2/2 positives and 0/3 control activations. No fixed regressions, recoveries or new failures. Focused fixtures passed.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded no eligible positives and no eligible controls after 3 exclusions. The separate supplemental comparison recorded 1/3 positives and 0/2 control hits.
