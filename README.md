# ĀMM – Ātras modernas mājaslapas

Static one-page website. No build step: Vercel serves index.html as is.

Before going live, replace the placeholders JUSU-DOMENS.lv (index.html, sitemap.xml, robots.txt, llms.txt) and the GA4 and Meta Pixel IDs in the CONFIG block at the bottom of index.html.

## Contact forms
Both forms (contact and calculator) send to pjdubults@gmail.com through FormSubmit (`formEndpoint` in the CONFIG block).
The first submission sends an "Activate Form" email to that inbox; nothing is delivered until that link is clicked once.
