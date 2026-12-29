# Cloudflare Pages

## Deployment address

The [provider documentation](https://developers.cloudflare.com/pages/configuration/preview-deployments/) describes the default addresses under pages.dev. Match one label on the document itself. An embedded asset, base URL or shared edge header cannot establish this address. The address identifies delivery even if the application forwards requests elsewhere. Custom domains are outside this check.

[Workers with Static Assets](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) is a separate deployment target. After migration, a workers.dev document or custom domain can still reference assets on pages.dev. Only the final document address counts. Neither a shared Cloudflare header nor a workers.dev address establishes the use of static assets.

TODO: Preview URLs add a hash or branch label. Revisit if document matching supports an extra label.

## Popup icon

Keep the outline. [Simple Icons](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/cloudflarepages.svg) has the Pages mark, but [Cloudflare’s trademark guidelines](https://www.cloudflare.com/trademark/) require permission for logo use outside the badge exception. This popup is not a site protection badge. Font Awesome Free 7.3.1 supplies the corporate cloud, which also appears on unrelated Cloudflare services.
