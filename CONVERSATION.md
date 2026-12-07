# How this repo came about

## 1. The original session

An earlier session wrote the rules up as a repo titled `//RULES//` (commit `fc39b33`) containing:
`README.md`, `BUILD_RULES.md`, `CONVERSATION.md`, `brand/` (shared stylesheet and wordmark list), `handoff/odin_work.ts` and `reports/brand-rollout.xlsx`.
That session could push only to repos that already existed, so it asked for an empty private repo named `RULES` (GitHub doesn't allow slashes in names). In the same work it set the ™ rule to the exact size and position used on the live site.

## 2. Creating the GitHub repo (2026-11-05)

- **Request:** finish what the earlier session started.
- **Done:** `InfinitumCorp/RULES` was created on GitHub as a private repo, left empty (no README, .gitignore or license).

## 3. Rebuilding the contents (2026-11-05)

- **Request:** the original commit `fc39b33` wasn't in any session on this computer, so rebuild the repo here.
- **Done:** every file was rewritten from the live Infinitum site build:
  - colors, fonts, type scale and the ™ rule from `assets/one-page.css`;
  - the wordmark list from the product catalog on the homepage (21 products plus 17 military editions);
  - the ODIN° layers and products from the ODIN° page build;
  - security headers and URL rules from `vercel.json`.
- These files replace `fc39b33`. They aren't a byte-for-byte copy of it.

## Open items

1. **Cloudflare.** The live site is currently set up for Vercel (`vercel.json`). Under these rules, hosting moves to Cloudflare Pages, connected to the site's GitHub repo.
2. **One repo per build.** The site and the product builds don't have their own InfinitumCorp repos yet. Create them and push each build.
3. **Rollout.** Work through [`reports/brand-rollout.xlsx`](reports/brand-rollout.xlsx) and confirm every product page uses the wordmark, ™ markup and shared stylesheet.
4. **Original commit.** If the session that made `fc39b33` is found, compare its files with these and merge anything that's missing.

## 4. Profit and data buyers (2026-11-11)

- **Request:** rewrite the rules for maximum profitability, keep security, then find data buyers.
- **Done:** sections 8–10 of `BUILD_RULES.md`. The numbered style, repo, and stack rules are unchanged so "rule 5" still means one repo per build. The contributor share stays 85%. Premise, Field Agent, and Roamler are listed as prospective buyers for retail and public-place observations. A restricted place can be licensed only when the owner opts in. No contract was created.

## 5. Web traffic buyers (2026-11-11)

- **Request:** find buyers for web traffic data.
- **Done:** Similarweb, Comscore, and Nielsen are prospective buyers in section 9 and in `TRAFFIC_BUYERS`. A packet exists only after opt-in, and it carries the site host and referral with the query string removed. `VEIL</>` VPN is not a source. No contract was created.

## 6. More buyers and a contact list (2026-11-11)

- **Request:** find more buyers and set up a contact list.
- **Done:** BeMyEye and NielsenIQ for places, Ipsos for web traffic. Field Agent is listed under its current name, StoreSight. Every row has the public contact page or inbox the company publishes. The working list is `infinitum-revenue/docs/buyer-contacts.md`. No contract was created.

## 7. Labyrinth live and mirrored (2026-12-07)

- **Request:** take the Labyrinth site (lbrnth.app) live, and from now on, when we push or merge to GitHub, send it to Labyrinth too.
- **Done:** rule 11 and the `lbrnth.app` row in section 6. The site goes in its own repo, `lbrnth-app`, on Cloudflare Workers. The mirror workflow lives there for every repo to copy. It stays dormant until Labyrinth can issue a mirror credential.

