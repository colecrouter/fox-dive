# Ext JS

Compare [Ext](https://docs.sencha.com/extjs/7.9.0/classic/Ext.html) with the following public distributions.

- [ext4](https://cdn.sencha.com/ext/gpl/4.2.1/ext-all.js)
- [ext5](https://cdn.sencha.com/ext/gpl/5.1.0/build/ext-all.js)
- [mode](https://cdnjs.cloudflare.com/ajax/libs/extjs/6.2.0/ext-modern-all.js)
- [touch](https://cdn.sencha.com/touch/sencha-touch-2.4.2/sencha-touch-all.js)

Fresh Chromium contexts loaded the scripts from a renamed local URL. Before rendering a panel, 4.2.1.883, 5.1.0.107 and Modern 6.2.0.981 exposed their own Ext.versions.extjs.version and Ext.create. The first two also rendered an Ext.Panel. Sencha Touch 2.4.2.571 shared create, ClassManager.get, getVersion and onReady while registering touch instead. The generic API and shared x- styles are unsafe alone. Custom builds without the registry and older 3.x releases remain gaps. No upstream code or reference keys are included.

Rules and fixtures are original. Browser fixtures reduce the observed page state to isolate the collector. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with resources matched 8/9 fixed positives. One iteration recovered one missing-rule case for 9/9. All 3 controls stayed clear, with no regressions or added cases. The only secondary findings were expected delivery providers (cdnjs). Touch activated the shared create check alone, below the reporting threshold. These are development checks, including reduced browser states and simulated requests.

## Popup icon

No redistribution terms were verified for the [Ext JS emblem](https://www.sencha.com/products/extjs/). The Sencha leaf covers other products. The EX badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.
