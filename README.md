# //RULES//

The build rules for every Infinitum Corporation project.

## The rules in short

1. **Style:** restrained and editorial. Large sans-serif type, white space, hairline rules, text-only heroes, purposeful motion, accessible by default.
2. **Fonts:** `'Helvetica Neue', Helvetica, Arial, sans-serif`. Headings at weight 400 with tight tracking. No web fonts.
3. **Colors:** paper `#ffffff`, ink `#111820`, muted `#52606b`, line `#d6dce1`, accent `#2454dd`. Nothing else.
4. **Wordmarks:** every product is written exactly as its wordmark and carries ™ as `<sup class="tm">™</sup>` at `.38em`, superscript, `line-height: 0`.
5. **One repo per build:** each build gets its own private repo under `InfinitumCorp`.
6. **GitHub + Cloudflare + Supabase:** GitHub holds the code, Cloudflare holds every product domain and hosts the products, and Supabase is the backend.
7. **Permissions:** agents build, commit and push. People approve repo creation, production deploys, DNS and anything that publishes or uses credentials.
8. **Profit:** every civil product has a price, or is a free funnel into one. The published data split stays 85% to the contributor. Stripe takes the card. No invented contracts.
9. **Data buyers:** Premise, StoreSight (Field Agent), Roamler, BeMyEye, then NielsenIQ for places. Similarweb, Comscore, Nielsen, then Ipsos for opted-in web traffic. The contact list is `infinitum-revenue/docs/buyer-contacts.md`. Prospective only. `VEIL</>` VPN is not a traffic source.
10. **Security holds:** sign in with `Cumulus://ID` (create one if you don't have one). Consent before any sale. Restricted places and web traffic leave the device only if the owner opts in. No raw media, credentials, mail, or query strings. Secrets stay out of repos and chat.

The full rules are in [`BUILD_RULES.md`](BUILD_RULES.md).

## Files

| Path | What it is |
|---|---|
| [`BUILD_RULES.md`](BUILD_RULES.md) | The full rules: style, fonts, colors, wordmarks and ™, repos, GitHub + Cloudflare + Supabase, permissions, profit, data buyers, and the security those cannot override |
| [`CONVERSATION.md`](CONVERSATION.md) | How this repo came about, request by request, plus the open items |
| [`brand/infinitum.css`](brand/infinitum.css) | Shared stylesheet: tokens, type, ™, focus and motion rules |
| [`brand/wordmarks.md`](brand/wordmarks.md) | Every product wordmark, its category and its page |
| [`handoff/odin_work.ts`](handoff/odin_work.ts) | ODIN°™ handoff module: the suite's layers and products as typed data |
| [`reports/brand-rollout.xlsx`](reports/brand-rollout.xlsx) | Per-product checklist for rolling the rules out |
