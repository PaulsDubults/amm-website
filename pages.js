/* Contact form on the guide pages. There is no form service behind it: the visitor sends the finished message from their own WhatsApp or e-mail. */
(() => {
  const EMAIL = 'pjdubults@gmail.com', WHATSAPP = '4569702427';
  const form = document.querySelector('form[data-page]');
  if (!form) return;
  const msg = form.querySelector('.msg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form).entries());
    const text = 'Labdien! Mani sauc ' + f.name + '.\n' + (f.message ? f.message + '\n' : '') + 'Kontakti: ' + f.contact + '\n(' + form.dataset.page + ')';
    if (e.submitter && e.submitter.value === 'whatsapp') {
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      msg.textContent = 'Atvēru WhatsApp ar gatavu ziņu. Atliek to nosūtīt.';
    } else {
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Pieteikums no mājaslapas – ' + f.name) + '&body=' + encodeURIComponent(text);
      msg.textContent = 'Atvēru Jūsu e-pasta programmu ar gatavu ziņu. Atliek to nosūtīt. Ja tā neatvērās, rakstiet uz ' + EMAIL + '.';
    }
  });
})();
