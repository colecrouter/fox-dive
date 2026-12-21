# Spring rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html).

Spring Security 6.5.5 CsrfMetaTagsTag.handleToken emitted the three metadata fields with a synthetic DefaultCsrfToken. Compare the documented two-tag template. A lone _csrf input, a generic header name and a servlet container do not establish Spring. The evidence identifies Spring Security conventions without assuming Spring Boot.

JSESSIONID can originate from a servlet container. No independent session evidence was tested. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../labs/workflow/infrastructure/frameworks.json) for coverage limits.
