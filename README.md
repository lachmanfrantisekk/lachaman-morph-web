# frantiseklachman.com

Personal website of František Lachman. Static site built with [Astro](https://astro.build),
Czech by default with an English version under `/en/`. Hosted on GitHub Pages, domain and
(later) the contact form backend on Cloudflare.

## Where to edit things

| What | Where |
| --- | --- |
| All text, Czech and English | `src/i18n/ui.ts` |
| Your projects (name, one-liner, slug) | `src/data/projects.ts` |
| Colours, fonts, spacing, light and dark mode | `src/styles/global.css` |
| Page structure | `src/components/Home.astro`, `src/components/ProjectPage.astro` |

Text in `[square brackets]` is a placeholder. Search for `[` in the two data files to find them all.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output goes to dist/
```

Commit the `package-lock.json` that `npm install` creates. The deploy workflow uses it when present.

## Deploy (GitHub Pages)

1. Repository **Settings > Pages > Build and deployment > Source**: choose **GitHub Actions**.
2. Merge to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

Until the custom domain is switched, the site is published as a preview at
`https://lachmanfrantisekk.github.io/lachaman-morph-web/` and is hidden from search engines.

### Repository variables

Set under **Settings > Secrets and variables > Actions > Variables**.

| Variable | Preview (default) | Launch on the custom domain |
| --- | --- | --- |
| `SITE_URL` | `https://lachmanfrantisekk.github.io` | `https://frantiseklachman.com` |
| `BASE_PATH` | `/lachaman-morph-web` | `/` |
| `PUBLIC_NOINDEX` | `true` (search engines blocked) | `false` |

## Launch checklist (switching frantiseklachman.com to this site)

1. Replace all `[placeholders]`, add the real projects, add the about text and photo.
2. Set the three variables above to the launch values and re-run the workflow.
3. **Settings > Pages > Custom domain**: enter `frantiseklachman.com`, then enable **Enforce HTTPS**
   once the certificate is ready.
4. In Cloudflare DNS, point the domain at GitHub Pages:
   - `A` records for `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` to `lachmanfrantisekk.github.io`
   - Keep the records on **DNS only** (grey cloud) until GitHub has issued the certificate, then you can turn the proxy on with SSL mode **Full**.
5. Submit `https://frantiseklachman.com/sitemap.xml` in Google Search Console.

## Contact form

The form in `src/components/ContactForm.astro` posts to `/api/contact`, a Cloudflare Worker in
[`worker/`](worker/README.md): Turnstile spam check, message stored in D1, notification email to
`hello@frantiseklachman.com`. Setup steps are in `worker/README.md`. Until the Worker is deployed
(and on the github.io preview, where `/api/contact` does not exist) the form shows a fallback with
the email address instead of failing silently.

## Project photos
Put the photos of a project into `src/assets/projects/<project id>/` (for example `src/assets/projects/pauladocce/1.jpg`).
They are picked up automatically, sorted by file name, resized, shown as a gallery on the project page and the first one
as the thumbnail on the home page. Project texts live in `src/data/projects.ts`.
