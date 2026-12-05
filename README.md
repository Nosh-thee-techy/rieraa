# ALMA, ELMA, and Aetheris

Proof-backed hub for three climate and civic systems:

- **ALMA** — dual-trigger flood early warning and proactive readiness for the Omo-Turkana basin
- **ELMA** — civic transparency before floods and emergency safety during floods
- **Aetheris** — multi-source flood verification with a challenge window and a one-time testnet release

The site is a Next.js App Router app. It runs with no database. Product links, proof records, and the sign-language preview are all local data plus optional environment variables.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

## Routes

| Path | What it is |
| --- | --- |
| `/` | Mission hub, comparison cards, proof strip, and the four-step loop |
| `/alma` | Early-warning command layout with a readiness matrix and sign preview |
| `/elma` | Before-flood ledger and during-flood safety, on one shared model |
| `/aetheris` | Five-stage claim inspector |
| `/evidence` | Filterable proof ledger |
| `/accessibility` | Sign-language studio |
| `GET /api/products` | All products, or one with `?slug=alma\|elma\|aetheris` |
| `GET /api/evidence` | Filter with `?product=`, `?category=`, and `?q=` |
| `POST /api/sign-language` | `{ text, urgency, locale }` → gloss, alert summary, playback |
| `GET /api/health` | Lightweight health check |

## Live product links

Edit `.env.local` (copy from `.env.example`). The app reads them in `src/config/deployments.ts`.

```bash
NEXT_PUBLIC_ALMA_DEPLOY_URL=https://your-alma-host
NEXT_PUBLIC_ALMA_REPO_URL=https://github.com/your-org/alma
NEXT_PUBLIC_ELMA_DEPLOY_URL=https://your-elma-host
NEXT_PUBLIC_ELMA_REPO_URL=https://github.com/your-org/elma
NEXT_PUBLIC_AETHERIS_DEPLOY_URL=https://your-aetheris-host
NEXT_PUBLIC_AETHERIS_REPO_URL=https://github.com/your-org/aetheris
```

If a variable is missing, the hub uses a placeholder (`https://alma-app.example.com` and the matching repo placeholder) and badges that link as a placeholder. Set the same variables in the Vercel project before a production deploy, then redeploy so the public values are baked into the build.

Product cards, page headers, and the deploy banners all use `src/config/deployments.ts`.

## Proof items

Add or edit records in `src/data/ecosystem.ts`. Each record has a product, a category (`hackathon`, `forum`, `architecture`, `backtest`, `demo`, `accessibility`), a date label, a source note, and a claim boundary:

- `validated-milestone` — IGAD Hackathon 2026 (4th of 334) and GHACOF74 in Kigali
- `prototype` — seeded ELMA demo, testnet escrow, sign-language preview
- `methodology` — architecture and the backtest framework (no published score in this hub)

Point `proofIds` on a product at the records that should show on its banner. Leave `href` off a record until you have a real public source. Do not describe seeded wards or sandbox hashes as live institutional or chain data.

## Sign-language avatar

The studio at `/accessibility`, the compact preview on `/alma`, and the floating **Sign avatar** button all call `POST /api/sign-language`.

The response includes gloss tokens, a high-contrast alert summary, and playback metadata. Presets:

- Flood Alert — Move to Higher Ground
- Check Nearest Open Shelter
- Ward Flood-Prep Budget & Relief Update

Urgency is `info`, `advisory`, `warning`, or `emergency`. Locale is `en` or `sw`. The `sw` tag does not machine-translate; the caption stays in the submitted wording.

The figure is a fallback animator so the page works with no external service. It is a timing preview, not a certified interpretation.

To connect a real avatar:

1. Set `NEXT_PUBLIC_SIGN_AVATAR_MEDIA_URL` to a video URL. The studio plays it in the slot marked `data-avatar-slot="video-webgl-sdk"`.
2. Or mount your WebGL / avatar SDK in that same slot inside `src/components/sign-language-studio.tsx`, and keep the gloss and caption strip.
3. `SIGN_AVATAR_API_KEY` is optional and server-only. The route reports `avatarServiceConfigured` and does not call an outside API, and it does not send the key to the browser.

Signing speed (slow, steady, fast) is applied in the browser on top of the steady hold time returned by the API.

## Deploy on Vercel

The repo includes `vercel.json` and `next.config.ts` (`cacheComponents` and `partialPrefetching` are on, which this Next.js version expects).

**GitHub import**

1. Push this project to GitHub.
2. In Vercel, import the repository. Framework preset: Next.js.
3. Add the `NEXT_PUBLIC_*` variables above, plus the optional avatar variables if you use them.
4. Deploy. `npm run build` is the production build.

**Vercel CLI**

```bash
npx vercel
npx vercel --prod
```

Set the environment variables in the Vercel project or pass them for the production environment before `vercel --prod`. After changing a `NEXT_PUBLIC_` value, redeploy.

`GET /api/health` should return `{ "ok": true, "database": "none" }`.

## Scope

This hub does not claim a live basin warning service, live county data feeds, a production payout rail, or a certified sign-language interpreter. Those boundaries are written on the pages and in the evidence ledger.
