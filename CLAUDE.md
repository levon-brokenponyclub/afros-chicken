# Afro's Chicken Shop website

Next.js (App Router, TypeScript) site, hosted on Vercel. Every page is prerendered; the only server code is the form handler (`app/api/send/route.ts`), which emails through Resend. There is no CMS or database: content lives in the files below.

> **This repo is public** (github.com/levon-brokenponyclub/afros-chicken). It has to stay public for now: see "Keep the repo public" under Vercel. Never commit keys, tokens, passwords, `.env` files or personal account details. Secret values live only in Vercel environment variables and the macOS keychain. Account names and emails are in `CLAUDE.local.md` (git-ignored, on the local machine only).

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, updates as you edit
npm run typecheck
npm run build      # must pass before every commit
npm start          # serves the build
```

Forms need `RESEND_API_KEY` and `MAIL_FROM`. Without them (locally and on Vercel previews) they answer "the form isn't set up yet", which is expected.

Next.js docs for the installed version are in `node_modules/next/dist/docs/`. Read the relevant page before using an API from memory.

## Where things are

| To change | Edit |
|---|---|
| Menu items, prices, descriptions, flavours, extras, homepage category cards | `data/menu.ts` |
| Shops, hours, phone numbers, coming-soon shops | `data/shops.ts` (also feeds the Contact and feedback dropdowns, the shop count on Shops, and the Careers table). The shop count in the About page timeline is typed in `app/about/page.tsx` |
| Header links, Mr D / Uber Eats / social links | `data/site.ts` |
| Footer | `components/Footer.tsx` |
| Text on a page | `app/<page>/page.tsx` (homepage: `app/page.tsx`) |
| Styles shared by every page | `app/globals.css` |
| Styles for one page | the `.css` file beside its `page.tsx`; `app/legal.css` for Terms, Privacy and PAIA |
| Who receives each form, email layout | `app/api/send/route.ts` |
| Old `.html` addresses | redirects in `next.config.ts` (add a new page here only if it once had a `.html` address) |

## Conventions

- **Links between pages are plain `<a>`, not `next/link`, on purpose.** Full page loads play the homepage loader on each visit and keep one page's CSS from leaking into the next.
- Images are plain `<img>` pointing at `/assets/…`. Resize before adding: products 800 px, menu cards 1200 px, feature photos 2400 px on the longest side, JPEG quality 82.
- A product photo is `public/assets/images/products/<photo>.jpg`. Set `crispyPhoto: true` only when `crispy-<photo>.jpg` exists too.
- Keep the grey-background product photos. The hero video files ship exactly as supplied.
- Scroll behaviour goes through `lib/motion.ts` (Lenis, scroll handlers, sticky-bar offset, page lock). Every effect cleans up after itself.
- Original artwork is in the local `Website Assets/` folder, which is not in Git.
- The first version of the site (static HTML built by Python in `mockups/` and `site/`) is in Git history up to `182597a`.

## Authentication

### GitHub (push access)
- Remote: `https://github.com/levon-brokenponyclub/afros-chicken.git` (HTTPS, not SSH).
- **No personal access token.** Push access comes from a GitHub account added as a **collaborator** on the repo (see `CLAUDE.local.md`).
- Git gets credentials from the GitHub CLI: `~/.gitconfig` has `credential.https://github.com.helper = !gh auth git-credential`. The system `osxkeychain` helper is also configured.
- If a push is refused for authentication:
  1. `gh auth status`. Inside Claude's sandbox it can falsely report "token in keyring is invalid" because of an x509 TLS error, so trust a push attempt over that message.
  2. Sign in again in your own terminal with `gh auth login -h github.com` (browser login), then run `gh auth setup-git`.
  3. A 403 instead of a 401 means the sign-in works but the account lacks write access, so the repo owner must re-check the collaborator invite.
  4. A 401 that persists may come from an old token saved in Keychain Access under `github.com`, which `osxkeychain` offers before `gh`. Delete that entry.
- **Large pushes (over ~1 MB) fail with `HTTP 401 … RPC failed; curl 56`** even when the sign-in is fine, because the chunked upload can't be resent with credentials. Use:
  ```bash
  git -c http.postBuffer=524288000 push origin main
  ```

### Vercel (hosting)
- Project `afros-chicken`. The link lives in `.vercel/project.json` (git-ignored).
- Vercel builds every push: `main` goes live (production), `preview` builds the staging site, other branches get one-off previews. Previews ask for a Vercel login. `vercel.json` sets the framework.
- The CLI isn't installed globally. Run it with `npx vercel@latest …` (signed-in account: see `CLAUDE.local.md`). If npm complains about root-owned cache files, add `npm_config_cache="$TMPDIR/npmcache"`.
- Production: https://www.afroschicken.co.za (afroschicken.co.za redirects to it), built from `main`.
- Preview (staging): https://afros-chicken.vercel.app, built from the `preview` branch (the domain is assigned to that branch in Vercel → Settings → Domains). Needs a Vercel login. Previews have no email settings, so forms there answer "the form isn't set up yet".
- If a push to `preview` points at a commit Vercel has already built, it may skip the build. Start one with `npx vercel@latest api -X POST "/v13/deployments" --input <file>` and a body of `{"name":"afros-chicken","project":"<project id>","gitSource":{"type":"github","repoId":<repo id>,"ref":"preview"}}` (ids: `.vercel/project.json` and the project's Git settings).
- **Keep the repo public.** When the repo is private, Vercel only deploys commits whose author is a member of the Vercel team, and the team has only the owner's account. Commits by collaborators are then **Blocked** ("commit author doesn't have permission"), both from GitHub pushes and from `vercel deploy`. This happened on 2026-12-18 when the repo was briefly made private. To make it private again, first add the collaborator to the Vercel team (Settings → Members; likely needs a Pro plan).
- Change env vars with `npx vercel@latest env update NAME --environment production`. `env rm` needs interactive confirmation. Redeploy after changing env vars.

### Resend (form email)
- **Live since 2026-12-18.** Forms email the real Afro's inboxes, routed in `app/api/send/route.ts`: contact, homepage feedback and careers go to info@, functions to functions@, and franchising to franchising@afroschicken.co.za. Each email's reply-to is the visitor.
- The API key is stored only in Vercel (account owner: see `CLAUDE.local.md`).
- Vercel environment variables (Production):

  | Variable | Purpose |
  |---|---|
  | `RESEND_API_KEY` | Resend API key (secret, never in the repo) |
  | `MAIL_FROM` | Sender: `Afro's Website <website@afroschicken.co.za>` |
  | `MAIL_TO_OVERRIDE` | Optional, normally **not set**. If set, every form goes to this one address instead (for testing). Remove it again afterwards |

- **Domain:** `afroschicken.co.za` is verified in Resend (region EU, Ireland). Its DNS is managed at Xneelo (konsoleH) and holds the Resend DKIM record (`resend._domainkey`), the `rsend` and `send` CNAMEs, and a monitoring-only DMARC record (`_dmarc`, `p=none`). Removing or changing any of them stops form email.
- **Never add Resend's "receiving" MX record** for `@`. It has a lower priority number than the domain's own mail server (`mail.afroschicken.co.za`), so it would take over all of Afro's incoming email.
- **If a form email doesn't arrive:** check spam, then Resend → Logs, then the Vercel logs for `api/send: Resend error`. Without `RESEND_API_KEY` and `MAIL_FROM` (locally and on previews) forms answer "the form isn't set up yet", which is expected.

## Release workflow: preview first, then production
1. Work on the `preview` branch (`git switch preview`, then `git pull origin preview`). Check the change at http://localhost:3000 on desktop and phone widths, and run `npm run typecheck` and `npm run build`.
2. Show the result and the diff. With a clear yes, commit and push to `preview` only. Never push straight to `main`.
3. Confirm the Vercel preview is ready and share https://afros-chicken.vercel.app.
4. Ask before promoting. On a yes, fast-forward `main` to `preview` and push `main`: `git switch main && git pull origin main && git merge --ff-only preview && git push origin main`. Then confirm the production deployment is ready and the change is on www.afroschicken.co.za.
5. To undo a bad release, use Instant Rollback in Vercel, then `git revert` the commit on `preview` and promote again.

## Working rules
- Changes go to `preview` first and reach `main` only after an explicit yes to promote (see above). Don't commit, push or deploy unless asked.
- The client's change documents are the source of truth for copy and layout. The Figma file is for assets only.
