# Tumakuru360

A static city directory for Tumakuru. Visitors pick a category block, see the businesses in it, and open a business's own page. Business owners email you to get listed.

| Route | What it is |
| --- | --- |
| `/` | Hero, landmark blocks, category blocks, "Host your business here" |
| `/restaurants/` | One page per category (12 of them) |
| `/restaurants/ruchi-restaurant/` | One page per business |
| `/directory/` | Search across every business |
| `/places/<name>/` | One page per landmark |
| `/credits/` | Photo credits, required by the photo licences |

Misspellings such as `/resturants/...` redirect to the right page (`public/_redirects`).

## Before you go live

1. **Replace the test email** in `app/site.ts`. Anyone can read a Mailinator inbox. You can add a WhatsApp number in the same file.
2. Ask a fluent reader to check the Kannada text.
3. Replace sample businesses with real ones as they sign up.

## Add a real business

1. In `app/businesses.ts`, copy the sample closest to it.
2. Change `slug` (this becomes its web address), name, text, prices, hours and `address`.
3. Add `whatsapp: '919812345678'` or `phone: '+91 98123 45678'`. The buttons then contact the owner directly.
4. **Delete the `sample: true` line.** This removes the Sample label and lets Google index the page and its category.
5. For its own photo, put `myphoto-640.webp` and `myphoto-1280.webp` in `public/photos/` and add an entry in `app/photos.ts`.

New category: add a line in `app/categories.ts`. It needs a photo that is already in `app/photos.ts`.

## Other edits

| To change | Edit |
| --- | --- |
| Colours of business pages | `.theme-...` in `app/globals.css`; fonts in `app/fonts.ts` |
| Landmarks | `app/places.ts` |

## 1. Run it on an iPad with GitHub Codespaces

1. Open a Codespace on your private GitHub repository. To avoid overwriting the old starter, use a fresh branch or use a new private repo.
2. Save this ZIP to iPad Files. In VS Code's Explorer, use **Upload** on the repository root and select the ZIP. Unzip it from the Codespaces terminal. If the root already contains files you want to keep, unzip to a new directory instead. Never commit the ZIP.
3. Run these commands from the folder containing `package.json`:

```bash
unzip -o tumakuru360-connected.zip  # skip if you already extracted it
npm ci
npm run dev
```

Open port **3000** in the **Ports** tab. Leave the port private. Open each block, try the ಕನ್ನಡ button, and search the directory for `ruchi` or `ರುಚಿ`.

## 2. Build and test the Cloudflare version

Stop the dev server with Ctrl+C, then run:

```bash
npm run build
npm run preview
```

Open private forwarded port **8787**. The production files are in `out/`. Check the home page, directory, direct links to a few businesses (including after a refresh), and a nonexistent URL. Stop local preview with Ctrl+C before deploying. Commit the source and `package-lock.json`, not `out/`, `.next/`, or the ZIP.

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
4. Verify `https://tumakuru360.in/`, `/directory/`, a landmark page, a category and a business page. Check `www` too if it was configured before. If you see a problem, use **Deployments → Rollback** on the previous deployment.

Cloudflare references: [Static assets](https://developers.cloudflare.com/workers/static-assets/get-started/), [Wrangler versions commands](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).
