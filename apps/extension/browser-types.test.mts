import type { Browser, WxtBrowser } from "wxt/browser";
import type { discover } from "@fox-dive/browser/discover";
import type { plan } from "@fox-dive/technologies";

// skipLibCheck can hide unresolved imports inside a dependency's declarations.
// Check the types used by the popup and background without executing browser code.
type HasKnownKeys<T> = string extends keyof T ? false : true;
type Check<T extends true> = T;
export type BrowserChecks = [
	Check<HasKnownKeys<WxtBrowser["tabs"]["query"]>>,
	Check<HasKnownKeys<WxtBrowser["runtime"]["connect"]>>,
	Check<HasKnownKeys<WxtBrowser["permissions"]["request"]>>,
	Check<HasKnownKeys<WxtBrowser["storage"]["local"]>>,
	Check<HasKnownKeys<WxtBrowser["alarms"]["onAlarm"]>>,
	Check<HasKnownKeys<Browser.runtime.Port>>,
	Check<HasKnownKeys<Browser.webRequest.OnBeforeRequestDetails>>,
	Check<HasKnownKeys<Browser.scripting.InjectionResult<ReturnType<typeof discover>>["result"]>>,
	Check<HasKnownKeys<typeof plan>>,
];
