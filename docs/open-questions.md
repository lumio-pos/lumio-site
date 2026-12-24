# Open questions

Points that are not decided yet. How an open question is handled is set in [CONTRIBUTING.md, section Docs](../CONTRIBUTING.md#docs).

## The owner decides

Release 0.1.0 waits for all three.

### O1. What does Lumio cost?

- **Now on the page:** Rp 199.000 a month and Rp 1.990.000 a year for each outlet, in `src/content/offer.ts`. The owner has not confirmed these amounts (24 December 2026).
- **Waits on it:** The price on the page and in the structured data for search engines.

### O2. What do the terms of service and the privacy policy say?

- **Now on the page:** `/syarat-layanan` and `/kebijakan-privasi` say that the text is being written. Nobody invents legal text (`docs/ARCHITECTURE.md`, "Copy").
- **Waits on it:** The two pages, and their place in the sitemap.

### O3. When does the back office open at `app.lumiopos.com`?

- **Now:** `lumio-web` has no release yet. The deploy of this site builds it with that address, so `/daftar` and `/masuk` lead nowhere before then.
- **Waits on it:** The first release of this site.
