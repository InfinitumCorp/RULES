# //RULES// — Build Rules

The rules every Infinitum Corporation build follows: websites, product pages, apps and handoff modules. Values are taken from the live Infinitum site build (`infinitum-site`, one-page redesign).

---

## 1. Style

- **Restrained and editorial.** Large sans-serif type, generous white space, thin rules between sections. No gradients, glows, drop shadows or decorative illustration.
- **Text-first heroes.** The hero is type only: no stock imagery, no background video.
- **One continuous navigation path.** The main navigation points to sections of the page. Deep pages (product notes, directories) stay reachable from those sections.
- **Expandable detail.** Long lists (services, products, capabilities) are collapsed rows (`<details>`) that open in place.
- **Motion with purpose.** One hero entrance plus interaction feedback. Every build honours `prefers-reduced-motion` and has a visible pause-motion control.
- **Accessible by default.** Skip link, visible focus outline (2px accent, 5px offset), keyboard-operable tabs and filters, and checks at desktop width and at 390px mobile width.

## 2. Fonts

| Use | Stack |
|---|---|
| All text | `'Helvetica Neue', Helvetica, Arial, sans-serif` |
| Fallback on legacy pages | `Arial, Helvetica, sans-serif` |

- Headings use weight **400**, not bold, with tight negative tracking: h1 `-0.065em`, h2 `-0.055em`, panel titles `-0.04em`.
- Body text is 16px with a line-height of 1.55.
- Hero h1: `clamp(68px, 10vw, 158px)`. Section h2: `clamp(42px, 5.6vw, 82px)`.
- Don't load web fonts. The system Helvetica / Arial stack *is* the brand.

## 3. Colors

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#ffffff` | Page background |
| `--ink` | `#111820` | Primary text, primary buttons, heavy rules |
| `--muted` | `#52606b` | Secondary text, labels |
| `--line` | `#d6dce1` | Hairline rules and borders |
| `--accent` | `#2454dd` | Interactive blue: links on hover, focus, selected state, reading progress |

- These five tokens are the whole palette. Don't add brand colors per product.
- Buttons are ink on white or white on ink and turn accent blue on hover.

See [`brand/infinitum.css`](brand/infinitum.css) for the shared stylesheet.

## 4. Wordmarks and ™

- **Every product name is written exactly as its wordmark**, including the symbols. See [`brand/wordmarks.md`](brand/wordmarks.md) for the full list: `:\ARCHITECT\`, `SCALVS.ai`, `ÆTHER`, `E(O)N`, `VEIL</>`, `>_ARGUS`, `ei·det·ic`, `[HRVST]`, `METATRON¹⁰⁰`, `+SPCTR`, `#THRONE`, `Cumulus://Cloud`, `ODIN°` and the rest.
- **Every wordmark carries ™** in headings, product rows, navigation lists and the footer.
- The slogan **"AI-powered. Blockchain-governed."** carries ™ wherever it appears as a tagline.
- **™ markup** is always `<sup class="tm">™</sup>`, placed directly after the wordmark with no space.
- **™ size and position** (exactly as on the live site):

  ```css
  sup.tm {
    font-size: .38em;
    vertical-align: super;
    line-height: 0;          /* never changes the line height */
    margin-left: .08em;
    letter-spacing: 0;
    font-weight: 400;
  }
  /* Small text (pillars, footer line, ODIN tagline, catalog status) */
  .pillars .tm, .one-footer > span .tm, .odin-tagline .tm, .catalog-status .tm { font-size: .65em; }
  ```

- Don't put ™ in `<title>`, meta descriptions or URLs.
- Military editions add ` MIL` after the wordmark (`>_ARGUS MIL`), with ™ after the wordmark itself.

## 5. One repo per build

- Each build (a site, an app, a product page set, a handoff module) gets **its own GitHub repository** under the `InfinitumCorp` organization.
- Repos are **Private** by default.
- Name repos in plain letters, numbers and hyphens. GitHub doesn't allow slashes, so a title like `//RULES//` becomes the repo `RULES`, and the title goes in the README.
- Every repo starts with a README that states what the build is, how to run it and where it is deployed.
- Don't mix builds in one repo, and don't keep a build only on one machine or in one chat session.

## 6. GitHub + Cloudflare

- **Source of truth: GitHub** (`github.com/InfinitumCorp/<repo>`). Every change is committed and pushed.
- **Hosting: Cloudflare** (Pages for static sites, Workers for anything with server logic), connected to the GitHub repo so a push to `main` deploys.
- Static sites keep the same security headers the current site uses: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, plus clean URLs without a trailing slash.
- Keep secrets out of the repo. Put them in Cloudflare environment variables or GitHub secrets.

## 7. Permissions

- Claude and other agents **may**: create files, commit, push to existing InfinitumCorp repos, open pull requests and run preview deploys.
- Agents **must ask first** before: creating or deleting repos, changing repo visibility, deploying to production domains, changing DNS, or anything that publishes or sends on the company's behalf.
- Agents **never** handle passwords, API keys or payment details in chat. Sign-ins are done by a person.
- Military-only products (ODIN° and all `MIL` editions) stay out of public token, data-sale and marketing material unless a person approves it.
