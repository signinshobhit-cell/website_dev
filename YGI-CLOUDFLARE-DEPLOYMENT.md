YGI Cloudflare deployment
=========================

The YGI application is packaged in `ygi-site.zip`. Cloudflare Workers Builds extracts the archive into `.cloudflare-ygi` and runs `npx wrangler deploy` using `wrangler.jsonc`. The Worker is `ygi-logistics`, served at `https://ygi.yuvglobal.com/`.
