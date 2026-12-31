# ĀMM – Ātras modernas mājaslapas

Static website. No build step: Vercel serves the files as they are.

The site address is https://amm-website-five.vercel.app. If it moves to its own domain, replace that address in every .html file, sitemap.xml, robots.txt and llms.txt. The canonical tags must always name the real address, otherwise Google leaves the site out.

The GA4 and Meta Pixel IDs in the CONFIG block at the bottom of index.html are still placeholders.

## Guide pages
Five Latvian pages written for Google searches: cik-maksa-majaslapa, facebook-reklamas-cena, majaslapa-gramatvedim, ka-izveidot-majaslapu-pasam, majaslapas-uzturesanas-izmaksas (.html files, served without .html because of vercel.json). They share pages.css and pages.js. When a price changes, update these pages, index.html, pricing.md and llms.txt.

## Contact forms
No form service is connected. FormSubmit was dropped on 31 Dec 2026 because its domain formsubmit.co stopped resolving. The homepage forms open the visitor's e-mail app; the guide pages offer WhatsApp or e-mail (pages.js). To connect a service later, set `formEndpoint` in the CONFIG block of index.html and add the same to pages.js.
