# Afro's Chicken Shop website

Static HTML site, served by Vercel from `site/`. Contact forms email through a Vercel function (`api/send.js`) and Resend.

> **This repo is public** (github.com/levon-brokenponyclub/afros-chicken). It has to stay public for now: see "Keep the repo public" under Vercel. Never commit keys, tokens, passwords, `.env` files or personal account details. Secret values live only in Vercel environment variables and the macOS keychain. Account names and emails are in `CLAUDE.local.md` (git-ignored, on the local machine only).

## How the site is built — don't hand-edit `site/`

`site/` is generated, and every package run wipes it:

1. `mockups/_build/build.py` writes the inner pages of `mockups/homepage-v1/` and refreshes the `<!-- @partial … -->` blocks inside the hand-written `mockups/homepage-v1/index.html`.
2. `mockups/_build/package.py` rewrites asset paths, optimises images and copies everything to `site/` (plus `tracker/` → `site/tracker/`).

Make changes in `build.py`, `homepage-v1/index.html`, `homepage-v1/site.css` or `homepage-v1/site.js`, then run from the repo root:

```bash
../.venv/bin/python mockups/_build/build.py
../.venv/bin/python mockups/_build/package.py
```

The venv sits one folder up (`Afros Website/.venv`) and has Pillow. `package.py` needs the local `Website Assets/` folder, which is not in git. A clean rebuild should reproduce the committed `site/` exactly, so check `git diff --stat site/` afterwards.

Preview locally: `python3 -m http.server 8123 --directory site`. This can't run `/api/send`, so test forms with the function stubbed.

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
- The CLI isn't installed globally. Run it with `npx vercel@latest …` (signed-in account: see `CLAUDE.local.md`). If npm complains about root-owned cache files, add `npm_config_cache="$TMPDIR/npmcache"`.
- Deploy production: `npx vercel@latest deploy --prod --yes` from the repo root. `vercel.json` sets `outputDirectory: site`, and `api/` is deployed as serverless functions.
- Production URL: https://afros-chicken.vercel.app
- **Keep the repo public.** When the repo is private, Vercel only deploys commits whose author is a member of the Vercel team, and the team has only the owner's account. Commits by collaborators are then **Blocked** ("commit author doesn't have permission"), both from GitHub pushes and from `vercel deploy`. This happened on 2026-12-18 when the repo was briefly made private. To make it private again, first add the collaborator to the Vercel team (Settings → Members; likely needs a Pro plan).
- Change env vars with `npx vercel@latest env update NAME --environment production`. `env rm` needs interactive confirmation. Redeploy after changing env vars.

### Resend (form email)
- The API key is stored only in Vercel (account owner: see `CLAUDE.local.md`).
- Vercel environment variables (Production):

  | Variable | Purpose |
  |---|---|
  | `RESEND_API_KEY` | Resend API key (secret, never in the repo) |
  | `MAIL_FROM` | Sender. Currently Resend's test sender `Afro's Website <onboarding@resend.dev>` |
  | `MAIL_TO_OVERRIDE` | Test mode: every form goes here (currently the Resend account owner's email) |

- **Test mode limit:** until `afroschicken.co.za` is verified in Resend, the test sender only delivers to the Resend account owner's email. Other recipients are rejected (403 in the Vercel logs as `api/send: Resend error`).
- **Go-live once the domain is verified:** set `MAIL_FROM` to `Afro's Website <website@afroschicken.co.za>`, delete `MAIL_TO_OVERRIDE`, then redeploy. Forms then route by `api/send.js`: contact, homepage feedback and careers go to info@, functions to functions@, and franchising to franchising@afroschicken.co.za.

## Working rules
- Commit straight to `main` (repo convention). Don't push or deploy unless asked.
- The client's change documents are the source of truth for copy and layout. The Figma file is for assets only.
