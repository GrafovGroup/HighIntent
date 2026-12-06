# HighIntent.ca

This repository builds the English and French versions of [HighIntent.ca](https://highintent.ca/), a Canadian B2B branding agency site hosted on WHC. Folvora is the live theme. The site generator uses Node.js 22 or newer and the Node standard library.

## Local preview

```sh
node scripts/build.mjs --folvora
node scripts/check-site.mjs --folvora
node --test scripts/check-inquiry.mjs
node scripts/preview.mjs --folvora
```

Open the [English homepage](http://127.0.0.1:4174/en/) or [French homepage](http://127.0.0.1:4174/fr/). Preview builds disable indexing. Rebuild and refresh after editing. The commands without `--folvora` select the earlier Studio theme.

## Production build

```sh
export SITE_ENV=production SITE_ORIGIN=https://highintent.ca
export BUILD_DIR=mockups/folvora/production/dist
node scripts/build.mjs --folvora
node scripts/check-site.mjs --folvora
```

Upload the contents of `BUILD_DIR`, including the Apache `.htaccess` files, to the domain's WHC document root. Keep the existing Google Search Console and Bing IndexNow verification files at the root. To include them in a fresh deployment, copy the files from the current host to `public/` before building.

## Editing the site

| Area | Source |
| --- | --- |
| English and French routes, content, metadata and portfolio | [src](src/) and [src/content](src/content/) |
| Live homepage, services, contact section and theme styles | [mockups/folvora](mockups/folvora/) |
| Shared assets, fonts and original project images | [public](public/) |
| Inquiry delivery, testing and optional measurement | [Form guide](docs/inquiries.md) |
| Public settings for local builds | [Example environment file](.env.example) |

The project includes the images used in the build. Project pages display the original full-color screenshots and photos. Regenerating the monochrome media used for service thumbnails and social cards with `node mockups/folvora/build-project-images.mjs` requires Sharp. Regenerating social cards with `node scripts/build-social.mjs --folvora` requires a built preview, Playwright and Chromium. Rebuild afterward to include the regenerated images.
