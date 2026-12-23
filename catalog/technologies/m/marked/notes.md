# Markdown rendering

The [bundle audit](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/results.md) covers two releases per renderer. A shipped parser does not prove it rendered the document. See [the lifecycle review](../../../../docs/lifecycle.md) for attribution concerns.

Compared the locked current packages [markdown-it](https://github.com/markdown-it/markdown-it) 15.1.1 and [Marked](https://github.com/markedjs/marked) 18.4.2 with default options. Calling markdown-it's render and Marked's parse separately on each input produced identical strings for all six.

~~~text
# Title
Hello **world**.
- one\n- two
> fox
[link](/x)
```js\nx()\n```
~~~

Replace each literal backslash-n with a newline. Reject these tags and the language class as renderer signatures. Hand-authored HTML can reproduce them too. Investigate plugins, other releases and transformed server output separately. A plugin signature may identify only the plugin.
