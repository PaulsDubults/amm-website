# ĀMM – Ātras modernas mājaslapas

Static one-page website. No build step: Vercel serves index.html as is.

Before going live, replace the placeholders JUSU-DOMENS.lv (index.html, sitemap.xml, robots.txt, llms.txt) and the Formspree, GA4 and Meta Pixel IDs in the CONFIG block at the bottom of index.html.

The "Kā notiek darbs" section is animated with GSAP and ScrollTrigger 3.15.1, kept in vendor/gsap (free standard licence, gsap.com/standard-license). Without them the section shows as four plain steps.
