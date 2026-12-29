# mdBook

Public HTML checked 2026-12-29. Fixtures are original minimal examples.

The current default HTML theme emits a namespaced sidebar, scrollbox element and page
wrapper. All are present before initialization in the mdBook manual, The Rust
Programming Language and the Cargo Book. The names and relationship are more specific
than the common sidebar classes and filenames such as book.js.
[Current theme](https://github.com/rust-lang/mdBook/blob/master/crates/mdbook-html/front-end/templates/index.hbs) · [mdBook manual](https://rust-lang.github.io/mdBook/) · [Rust book](https://doc.rust-lang.org/book/) · [Cargo book](https://doc.rust-lang.org/cargo/)

TODO: Compare older unprefixed themes with other book generators. The v0.4 template uses an mdBook-specific sidebar state key alongside generic IDs. [Legacy theme](https://github.com/rust-lang/mdBook/blob/v0.4.40/src/theme/index.hbs)

## Popup icon

The mdBook HTML theme’s black book favicon uses a separate CC BY 4.0 artwork license. The book design is attributed to Dave Gandy. Fox Dive resized the upstream PNG to 40 px.
[Source](https://github.com/rust-lang/mdBook/blob/fa459cce6a11308d9e8e522ea98e7e194dc8ce65/crates/mdbook-html/front-end/images/favicon.png) · [Artwork license](https://github.com/rust-lang/mdBook/blob/fa459cce6a11308d9e8e522ea98e7e194dc8ce65/crates/mdbook-html/front-end/images/LICENSE-CC-BY-4.0) · [Attribution](https://github.com/localizethedocs/static) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
