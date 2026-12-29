# Tumakuru360

A static city directory for Tumakuru. Visitors pick a category block, see the businesses in it, and open a business's own page. Business owners fill in a form to get listed. It is sent through bhargavengineering.com (repo `lekha-tracker-receipt-analyzer`, `app/api/register-business`), which emails hello@tumakuru360.in. If you change the form's fields or checks in `app/register.ts`, change `lib/businesses.ts` there too, and publish that first.

| Route | What it is |
| --- | --- |
| `/` | Film (`public/video`), category blocks, landmark blocks, "We build your business website", prices, About us |
| `/restaurants/` | One page per category (12 of them) |
| `/restaurants/ruchi-restaurant/` | One page per business |
| `/directory/` | Search across every business |
| `/places/<name>/` | One page per landmark |
| `/credits/` | Photo credits, required by the photo licences |

Misspellings such as `/resturants/...` redirect to the right page (`public/_redirects`).

## Before launch

tumakuru360.in shows "Something new is coming" with the form for shop owners. The full site is ready at `/demo/`, to show to customers. It isn't locked, but search engines are asked to skip it, and nothing on the first page links to it.

**To launch:** set `launched` to `true` in `app/site.ts` and publish. The full site becomes the home page and its real pages can appear in search. `/demo/` keeps working, so shared links don't break.

## The assistant

"Ask Tumakuru360" answers questions with Google Gemini, using only this site's own data (`worker/knowledge.ts` builds it from the same files as the pages). It leaves sample businesses out. Its rules and the model name are in `worker/ask.ts`.

- **Key:** the secret `GEMINI_API_KEY` in Cloudflare. Add it under Settings → Variables and secrets, not the similar list under Build. Preview links need their own copy, under Previews Base there, and only previews created afterwards get it. Never put the key in a file here.
- **Limits:** each visitor can ask about 10 questions a minute. When Google's allowance is used up, the assistant points to search and the form instead.
- **Trying it on your computer:** put `GEMINI_API_KEY=...` in a file named `.dev.vars`, which git ignores. Then run `npm run build` and `npm run preview`.

## Still to do

1. Add your WhatsApp number in `app/site.ts`. The WhatsApp buttons then appear and open a chat with it.
2. Ask a fluent reader to check the Kannada text.
3. Add real businesses as they sign up. A category's samples disappear once it has a real one.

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
| Colours and layout of the main pages | `app/looks.css`. Light mode is `day`, dark mode is `dusk` |
| Home page film | `public/video/day`, `dusk` and their `-tall` versions for phones. Each has a `.mp4` and a `.webp` first picture |

Two earlier designs, light island and neon street, are kept in the branch `old-designs`.

`worker/index.js` sends the films in parts, because Safari stops playing without that and Cloudflare sends static files whole. Only `/video/*` and `/api/*` go through it. The free Cloudflare plan allows 100,000 such requests a day. Past that, visitors see the still picture instead.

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

## 3. Go live

The Worker `tumakuru360` serves `tumakuru360.in` and `www`. It is connected to this repository, so **every change that reaches `main` is built and goes live**. Work on another branch and merge when you're happy.

- The `name` in `wrangler.jsonc` must stay `tumakuru360`, to match the Worker.
- Build progress: Cloudflare > Workers & Pages > tumakuru360 > **Deployments**.
- If something looks wrong, roll back to the previous version on the same page. The domains stay attached.

Cloudflare references: [Static assets](https://developers.cloudflare.com/workers/static-assets/get-started/), [Wrangler versions commands](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).
