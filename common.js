// Shows the visitor's business name when the link has ?n=Name, and explains demo buttons.
(() => {
  const given = (new URLSearchParams(location.search).get('n') || '').trim().slice(0, 60);
  const name = given || document.body.dataset.sample;
  document.querySelectorAll('[data-name]').forEach(e => { e.textContent = name; });
  document.title = name + ' | Sample website design';

  const note = document.createElement('div');
  note.className = 'sample-note';
  note.innerHTML = 'Sample design by <a href="https://webdesignsbengaluru.com/">Web Designs Bengaluru</a>. Not a live business website. Prices and timings are examples.';
  document.body.prepend(note);

  const box = document.createElement('dialog');
  box.className = 'demo';
  box.innerHTML = '<h2></h2><p></p><blockquote></blockquote><button type="button">Close</button>';
  document.body.append(box);
  box.querySelector('button').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  window.demo = (kind, message) => {
    const text = {
      whatsapp: ['This opens WhatsApp', 'On your own website, this button starts a chat to your number with this message ready to send:'],
      call: ['This calls you', 'On your own website, one tap on this button phones your number.'],
      map: ['This opens Google Maps', 'On your own website, this button gives directions to your door.']
    }[kind];
    box.querySelector('h2').textContent = text[0];
    box.querySelector('p').textContent = text[1];
    const q = box.querySelector('blockquote');
    q.hidden = !message; q.textContent = message || '';
    q.style.display = message ? '' : 'none';
    box.querySelector('button').style.marginTop = message ? '' : '18px';
    box.showModal();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-demo]');
    if (b) demo(b.dataset.demo, b.dataset.message);
  });
})();
