# Apache Wicket

[Apache's running example](https://examples10x.wicket.apache.org/ajax/) emitted versioned /wicket/resource/org.apache.wicket.* scripts and styles, wicket-ajax-base-url and Wicket.Ajax.ajax calls. [Ajax guide](https://cwiki.apache.org/confluence/spaces/WICKET/pages/27831604/Wicket%2BAjax). The [6.30.0](https://repo.maven.apache.org/maven2/org/apache/wicket/wicket-core/6.30.0/) and [11.0.0](https://repo.maven.apache.org/maven2/org/apache/wicket/wicket-core/11.0.0/) core and sources JARs provide org/apache/wicket/ajax/res/js, Ajax reference classes and markup/html/form/Form.java. 10.3.0 also ships the jQuery Ajax pair. Test the unversioned Ajax script endings separately for removed scripts. Versioned paths evade exact suffix matching after removal.

For non-Ajax forms, pair the old IFormSubmitListener action with a hidden _hf_0 input, or require the modern hidden-fields class, hidden state and generated ID together. The class alone, session IDs, numeric actions, generic fetch, jQuery and the unrelated Wicket geometry global cannot establish presence. A hand-built form can imitate the pattern. Stripped or customized output can hide every signal.

Fresh Chromium snapshots before and after loading 6.30.0 jQuery 2.2.4 + event + minified Ajax, 11.0.0 jQuery 3.7.1 + minified Ajax and 11.0.0 native Ajax all gained Wicket.Ajax.Call as a function. jQuery alone did not. The rendered fixture isolates that observation with a synthetic binding. No callback is required.

Started 2026-12-28 00:24:43 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. New ID, no prior cases. Development freeze with unchanged starter rule found 0/11 and activated 0/5 controls. One revision recovered 11/11 at Probable with 0/5 control activations, no secondary hits, additions or regressions. Original synthetic examples and rules. No third-party code or artwork included. Icon omitted pending approval.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/3 positives and 0/1 control hits. The separate supplemental comparison recorded 3/3 positives and 0/3 control hits.
