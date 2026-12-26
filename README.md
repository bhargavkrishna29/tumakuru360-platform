# Tumakuru360

A static website that shows off Tumakuru's landmarks and sells website design to local businesses. Visitors open a block, use a complete sample site, and press **Get this website**.

| Route | What it is |
| --- | --- |
| `/` | Hero, landmark blocks, eight website blocks, how it works, enquiry |
| `/places/<name>/` | One page per landmark, with directions |
| `/directory/` | All designs with search and filters. `?category=restaurants` style links work |
| `/demo/<kind>/` | Sample sites: restaurant, marriage-hall, clinic, silks, homestay, coaching, properties, salon |
| `/credits/` | Photo credits, required by the photo licences |

## Before you go live

1. **Add your WhatsApp number** in `app/site.ts`. Until then the enquiry form is hidden and every contact button opens bhargavengineering.com.
2. Ask a fluent reader to check the Kannada text.

The home, landmark and design pages can be indexed by search engines. The sample sites cannot, because their businesses are made up. The site has no accounts, tracking or backend.

## Where to edit

| To change | Edit |
| --- | --- |
| WhatsApp, phone, company | `app/site.ts` |
| Sample sites: text, prices, new business types | `app/designs.ts`; colours in `app/globals.css` (`.theme-...`); fonts in `app/fonts.ts` |
| Landmarks | `app/places.ts` |
| Photos and credits | `public/photos/` and `app/photos.ts` |

## 1. Run it on an iPad with GitHub Codespaces

1. Open a Codespace on your private GitHub repository. To avoid overwriting the old starter, use a fresh branch or use a new private repo.
2. Save this ZIP to iPad Files. In VS Code's Explorer, use **Upload** on the repository root and select the ZIP. Unzip it from the Codespaces terminal. If the root already contains files you want to keep, unzip to a new directory instead. Never commit the ZIP.
3. Run these commands from the folder containing `package.json`:

```bash
unzip -o tumakuru360-connected.zip  # skip if you already extracted it
npm ci
npm run dev
```

Open port **3000** in the **Ports** tab. Leave the port private. Open each block, try the ಕನ್ನಡ button, and search the designs for `ruchi` or `ನಮ್ಮ ರುಚಿ`.

## 2. Build and test the Cloudflare version

Stop the dev server with Ctrl+C, then run:

```bash
npm run build
npm run preview
```

Open private forwarded port **8787**. The production files are in `out/`. Check the landing, directory, direct links to each demo (including after a refresh), and a nonexistent URL. Stop local preview with Ctrl+C before deploying. Commit the source and `package-lock.json`, not `out/`, `.next/`, or the ZIP.

## 3. Deploy a separate Cloudflare Workers preview

```bash
npx wrangler login
npx wrangler whoami
npx wrangler deploy --dry-run
npm run deploy:preview
```

If interactive login cannot return to your Codespace, create a Cloudflare API token using the **Edit Cloudflare Workers** template, scoped to your account. Save it as a GitHub Codespaces secret named `CLOUDFLARE_API_TOKEN` and restart the Codespace; set `CLOUDFLARE_ACCOUNT_ID` as a second Codespaces secret if needed. Skip `wrangler login` in token mode and run the remaining commands. Never commit or paste the token into chat. Verify the Cloudflare account and check that `tumakuru360-directory-preview` is available or yours before deploying; choose a different name in `wrangler.jsonc` if needed.

Open the `workers.dev` URL Wrangler prints and run the same checks. This URL is public to anyone who can reach it; keep real data out. The package does not configure any production domain on the preview Worker.

## 4. Go live only when you're happy with the preview

1. In **Workers & Pages**, open the **existing** Worker that currently serves `tumakuru360.in`. Under **Settings → Domains & Routes**, verify the domain and copy that Worker's exact name; do not assume it is `tumakuru360`. Save the current version ID from **Deployments** so you can roll back. These steps assume your live Worker serves only the old static landing page. If it also has a script, persistent bindings, redirects or other app behavior, review those before switching versions.
2. From the same Codespace, with the preview's tested `out/` still present, set the shell variable to the verified live Worker name. Upload a version without moving live traffic:

```bash
LIVE_WORKER='REPLACE_WITH_EXACT_EXISTING_WORKER_NAME'
npx wrangler versions upload --name "$LIVE_WORKER" --keep-vars --dry-run
npx wrangler versions upload --name "$LIVE_WORKER" --keep-vars --message "Tumakuru360 directory preview"
```

3. In the **existing** Worker's **Deployments** tab, find the uploaded version by its ID or message and create a deployment sending **100%** of traffic to it. Do not remove or re-add the custom domains. No Dynadot nameserver changes are part of this release.
4. Verify `https://tumakuru360.in/`, `/directory/`, a landmark page and all demo URLs. Check `www` too if it was configured before. If you see a problem, use **Deployments → Rollback** on the previous deployment.

Cloudflare references: [Static assets](https://developers.cloudflare.com/workers/static-assets/get-started/), [Wrangler versions commands](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).
