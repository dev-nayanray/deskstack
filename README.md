# Desk-setup affiliate site (Astro)

An Astro site for honest developer and home-office gear reviews, earning through Amazon Associates.
Name: **DeskStack**, domain: **deskstackhq.com** (set in `src/site.config.ts`).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321, shows drafts too
npm run build    # static site in dist/, drafts left out
npm run preview
```

Needs Node 22.23 or newer (Astro 7).

## Before launch, fill these in

1. `src/site.config.ts`: domain and contact email are set to deskstackhq.com; add your Amazon tag later.
2. `robots.txt` is generated from the site address, so it needs no edits.
3. `public/images/author.jpg`: your photo, then uncomment the image in `src/pages/about.astro`.
4. `src/pages/privacy.astro`: set the date and review the text (add analytics there if you add any).

## Writing posts

Posts live in `src/content/posts/*.md`. Each has a `type`:

| type | Use for |
| --- | --- |
| `review` | One product you have actually used. Set `handsOn: true`, `testingNotes`, `rating` (0 to 10), `verdict`. |
| `guide` | "Best X for Y" lists. Picks are numbered. |
| `comparison` | Two or more products side by side, with the `compare` table in the front matter. |
| `setup` | Your own desk setup page. |

Rules built into the layouts:

- Every post shows the Amazon disclosure at the top, and the footer shows it on every page.
- Every product shows **Used and tested by me** only when `handsOn: true`; otherwise **Researched, not tested by me**.
- Review rich-result data is only added for hands-on reviews with a rating.
- No prices anywhere. Amazon only allows prices that come from its own API (Creators API, needs 10 sales in 30 days).
- Amazon links get `rel="sponsored nofollow noopener"`.

### Amazon links

Each product has either an `asin` (10-character code after `/dp/` in the Amazon address) or a `search` phrase.
With an ASIN the button goes to that product; without one it goes to an Amazon search. Both carry your tag.
Never copy Amazon's product photos; use your own photos in `public/images/`.

## Drafts included

All five are `draft: true` and full of TODOs for your own models, photos and findings:

1. `my-developer-desk-setup.md`: setup page for the gear you own
2. `best-usb-c-hubs-for-laptops.md`: buying guide, advice written, picks to fill
3. `best-budget-mechanical-keyboards-for-programmers.md`: buying guide, advice written, picks to fill
4. `usb-c-hub-review-template.md`: review template for a hub you own
5. `anker-vs-ugreen-gan-chargers.md`: comparison, table values to take from maker spec pages

Nothing has been deployed, and no domain, hosting or Amazon account has been set up.

## Domain (checked on Cloudflare Registrar, 23 Dec 2026)

`deskstack.com`, `.co`, `.net`, `.org`, `.app`, `.xyz`, `.pro`, `thedeskstack.com`, `getdeskstack.com` and `mydeskstack.com` are taken.

| Domain | First year | Renews |
| --- | --- | --- |
| deskstackhq.com (top pick) | $11.17 | $11.17 |
| deskstack.dev | $8.20 | $12.20 |
| deskstack.us | $6.50 | $6.50 |
| deskstack.io | $32.00 | $50.00 |

Prices change; check again before buying.

## Live now on workers.dev (free)

The repo is ready for Cloudflare Workers Builds (`wrangler.jsonc` serves `dist/`).

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick `deskstack`.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy` (the default).
3. Deploy. The site appears at `https://deskstack.<your-account>.workers.dev`.
4. In the project's **Settings → Build → Variables**, add `SITE_URL` = that workers.dev address, then redeploy, so links and the sitemap use it.
5. When deskstackhq.com is bought, add it under **Settings → Domains & Routes**, change `SITE_URL` to `https://deskstackhq.com` (or delete it), and redeploy.

## Go-live steps (with the domain)

1. Buy the domain (Cloudflare Registrar keeps DNS and hosting in one place, like ailico.top).
2. Create a GitHub repo (private is fine) and push this folder. `node_modules/`, `dist/` and `.astro/` are already ignored.
3. In Cloudflare, create a Workers/Pages project from that repo: build command `npm run build`, output folder `dist`, and set `NODE_VERSION` to 22.23 or newer.
4. Add the domain as the project's custom domain.
5. The domain is set in `src/site.config.ts` (robots.txt follows it automatically). Cloudflare Email Routing can forward hello@ your domain to your Gmail for free.
6. Finish 15 to 20 posts and remove `draft: true` from each.
7. Add the site to Google Search Console and submit `/sitemap-index.xml`.
8. Apply to Amazon Associates (US). When Amazon gives you a tag, put it in `AMAZON.tag` in `src/site.config.ts` and push: every Amazon link updates on the next build.
9. Complete the W-8BEN tax interview and add your Payoneer USD receiving details in Associates Central.
