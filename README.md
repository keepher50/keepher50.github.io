# Steward Asset Recovery LLC — Final Merged Website (UNPUBLISHED)

Merged Dec 26, 2026 (Loop 2 part A). **Not published / not hosted publicly — John approval required before publishing, sending, or spending.**

## Merge provenance — best of both

- **Base (Red):** `~/workspace/steward-asset-recovery-site/` — design, hero, priced service cards, filter tabs, fee estimator, FAQ, mailto contact form, disclosures, footer.
- **Merged in (Gemini corrected):** `~/workspace/steward-asset-recovery-site-gemini/corrected-index.html` —
  - all 10 service lines in plain words (new "All service lines" section + nav link + 3 new contact-form options);
  - Google Business Profile work quoted after the audit, final quote confirmed before work starts;
  - property recovery is service-only: no buying, wholesaling, property management, or tenant placement;
  - Nebraska disclosure statute cite (Neb. Rev. Stat. § 69-1317(b)) and free-claim link treasurer.nebraska.gov;
  - Recall Recovery: signed written authorization + verified owner identity, free direct filing with manufacturers/administrators, never buy/sell/broker/take possession of recalled units;
  - grant info strictly free / no upfront grant-writing fees; content original-only with AI disclosure, no income claims; opt-in email with sender ID + unsubscribe, affiliate disclosure; mystery shopping/panels never pay to join, no fake accounts; jobs truthful-only, no employment/income guarantee; Neapolitan permission before recording, no patrons filmed.
- **Deliberately NOT merged (Marcus gate / internal-only):**
  - Gemini corrected draft's internal operational scoreboard ($0 landed / 50 businesses contacted / blocked on John read-back) — internal ops, not public copy. It lives in the AgentFlow Hub Ops tab instead.
  - Vending "gated future idea / non-operational" plan note — not a current service line, kept off the public page.
  - Everything from the uncorrected Gemini `index.html` that failed the gate: "fiduciary/forensic" claims, $1,482,900 pipeline / $312,400 escrow figures, $100,000+ institutional contingency, "AgentFlow Ops Dashboard v4.2". None of it is in this package.

## Marcus gate (verified in tests, Dec 26, 2026)

- Pricing: Missed-Call Setup **$520** ($260 deposit to start / $260 when live, agreed in writing), Launch/Website **$380**, Reputation Help **$290**, Spreadsheet Fix **$160**, Business Audit **$130**.
- Nebraska finder: fee capped at **10%**, **no fee until 24 months after publication**, **owner can claim free directly from the Nebraska State Treasurer**; fee only after the owner is paid, where lawful and agreed in writing.
- Recall Recovery: free check; qualifying recalls **$100+**; fee **25–30% only after the refund lands**; no refund, no fee.
- Footer/contact: Steward Asset Recovery LLC, **301 W Nile Street, Cairo, NE 68824**; **jsteward50.sj@proton.me**; **(405) 697-1442**.
- No fake claims: no testimonials, no earnings/refund/ranking/sales promises, no fake reviews; "not a government agency" stated; estimator labeled illustration-only.

## Files

| File | Purpose |
|---|---|
| `index.html` | Single-page site: hero, priced services, 10 service lines, how it works, fee estimator, disclosures, FAQ, contact form |
| `styles.css` | All styling — navy/gold, responsive, mobile nav |
| `app.js` | Mobile nav, service filter tabs, fee estimator, form validation + mailto builder |
| `README.md` | This file |

No frameworks, no build step, no backend, no tracking, no data collection. The contact form only builds a `mailto:` to jsteward50.sj@proton.me in the visitor's own email app; nothing is sent or stored by the website.

## Preview (local only)

```bash
cd steward-asset-recovery-site-final
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Before publishing (John's call)

1. John reviews copy, prices, phone, and email.
2. Choose hosting/domain, then publish. Until then: **do not publish/host publicly.**
