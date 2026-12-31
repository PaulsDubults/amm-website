# ĀMM – Ātras modernas mājaslapas

Static one-page website. No build step: Vercel serves the files as they are.

The site address is https://ammajaslapas.lv. The old address amm-website-five.vercel.app redirects there (vercel.json). If the domain changes, replace that address in index.html, sitemap.xml, robots.txt, llms.txt and vercel.json. The canonical tags must always name the real address, otherwise Google leaves the site out.

The GA4 and Meta Pixel IDs in the CONFIG block at the bottom of index.html are still placeholders.

## Contact forms
No form service is connected. FormSubmit was dropped on 31 Dec 2026 because its domain formsubmit.co stopped resolving. Both forms open the visitor's e-mail app. To connect a service later, set `formEndpoint` in the CONFIG block of index.html.
