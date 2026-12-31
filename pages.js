/* Contact form on the guide pages. Sends through FormSubmit; if that fails, opens the visitor's e-mail app with the message filled in. */
(() => {
  const EMAIL = 'pjdubults@gmail.com';
  const form = document.querySelector('form[data-page]');
  if (!form) return;
  const msg = form.querySelector('.msg'), btn = form.querySelector('button');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form).entries());
    if (f._gotcha) return;
    delete f._gotcha;
    f.lapa = form.dataset.page;
    const subject = 'Pieteikums no mājaslapas – ' + f.name;
    const label = btn.textContent;
    btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Nosūtu…'; msg.textContent = '';
    try {
      const extra = { _subject: subject, _template: 'table', _captcha: 'false' };
      if (/^\S+@\S+\.\S+$/.test(f.contact)) extra._replyto = f.contact;
      const r = await fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...f, ...extra }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== 'true') throw new Error(r.status);
      msg.className = 'msg ok'; msg.textContent = 'Paldies! Ziņa ir nosūtīta. Drīz sazināšos.';
      form.reset();
    } catch (err) {
      msg.className = 'msg bad';
      msg.textContent = 'Forma ziņu nenosūtīja. Atvēru Jūsu e-pasta programmu ar gatavu ziņu, atliek nospiest “Sūtīt”. Ja tā neatvērās, rakstiet uz ' + EMAIL + ' vai WhatsApp +45 69 70 24 27.';
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent('Vārds: ' + f.name + '\nKontakti: ' + f.contact + '\n\n' + f.message);
    }
    btn.removeAttribute('aria-busy'); btn.textContent = label;
  });
})();
