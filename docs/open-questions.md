# Open questions

Points that are not decided yet. How an open question is handled is set in [CONTRIBUTING.md, section Docs](../CONTRIBUTING.md#docs).

## The owner decides

Release 0.1.0 waits for both.

### O2. What do the terms of service and the privacy policy say?

- **Options:**
  - The owner supplies both texts.
  - The site goes live while `/syarat-layanan` and `/kebijakan-privasi` say that the text is being written.
- **Recommendation:** Assessment: the first option, because people sign up through this site. Nobody invents legal text ([ARCHITECTURE.md](ARCHITECTURE.md), "Copy").
- **Waits on it:** The two pages, and their place in the sitemap.

### O3. Does the site wait for the back office at `app.lumiopos.com`?

- **Options:**
  - It goes live after the first release of `lumio-web`.
  - It goes live before, built without `VITE_BACKOFFICE_URL`, and `/daftar` and `/masuk` say that they are not open yet.
- **Recommendation:** The first option, which the owner chose for now on 24 December 2026.
- **Waits on it:** The value of `VITE_BACKOFFICE_URL` in `.github/workflows/deploy.yml`.
