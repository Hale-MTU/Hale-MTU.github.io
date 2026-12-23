# Hale website

The website of Hale MTÜ and its apps, OpenVitals, OpenWatch and OpenBridge, at [hale.ngo](https://hale.ngo/), built with TypeScript and the Next.js App Router as a static export served by GitHub Pages, like the documentation site.

The site is available in 14 languages: English (`/en`), Czech (`/cs`), German (`/de`), Spanish (`/es`), Estonian (`/et`), Finnish (`/fi`), French (`/fr`), Galician (`/gl`), Italian (`/it`), Japanese (`/ja`), Polish (`/pl`), European Portuguese (`/pt`), Russian (`/ru`) and Simplified Chinese (`/zh`). Each language is one file in `lib/locales/`. Visiting `/` sends the browser to a locale: the one in the `NEXT_LOCALE` cookie when set, otherwise the first of the browser's languages the page has, otherwise English. Every language page sets that cookie, so a later visit to `/` returns to the last language seen. Without JavaScript, `/` lists the languages instead.

## Analytics and privacy

Every language page loads [Plausible](https://plausible.io/) (`app/components/PlausibleAnalytics.tsx`); `/` only redirects, so it isn't counted. The browser would report that redirect as the referrer, so the site's redirects carry the original one in a `landing_referrer` parameter (`lib/referrer.ts`). The landing page removes the parameter from the address and passes its value to Plausible.

The website's privacy notice is at `/<locale>/privacy/`, with its text in `lib/locales/`. When what the site collects changes, update the notice in every language and `websitePrivacyUpdated` in `lib/links.ts`.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run typecheck
npm run build
```

The build writes every page to `out/` as `<path>/index.html`. To preview the exported site rather than the dev server:

```sh
python3 -m http.server --directory out 3000
```

## GitHub Pages

The GitHub Actions workflow (`.github/workflows/test.yml`) builds the site on every push and pull request and, on a push to `main`, deploys `out/` to GitHub Pages.

This repository is the organization's Pages site, which is why it is named `Hale-MTU.github.io`: GitHub Pages serves the organization's other repositories that have no custom domain of their own under this one's domain, at `/<repository name>`. That is how the documentation (`Hale-MTU/docs`) is at `hale.ngo/docs`, the blog (`Hale-MTU/blog`) at `hale.ngo/blog` and the F-Droid repositories (`Hale-MTU/fdroid`) at `hale.ngo/fdroid`, each deployed from its own repository, and why no page here may be named `docs`, `blog` or `fdroid`. `app/robots.ts` writes the one `robots.txt` of the domain and lists the three sitemaps.

One-time setup: in the repository's Settings → Pages, set the source to "GitHub Actions" and the custom domain to `hale.ngo`, and turn on "Enforce HTTPS" once the certificate is issued. In DNS, the apex `hale.ngo` has the A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153` and the AAAA records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`; `www` is a `CNAME` record pointing to `hale-mtu.github.io`. `docs.hale.ngo` and `blog.hale.ngo`, where the documentation and the blog used to be, are `CNAME` records to `hale-mtu.github.io` too, served by the `docs-redirect` and `blog-redirect` repositories, which send every old address to its page under `hale.ngo`. The old address, openvitals.health, is served by a separate redirect site that forwards every path here.

## License

The Hale website is licensed under the [`GNU Affero General Public License v3.0 or later`](LICENSE).
