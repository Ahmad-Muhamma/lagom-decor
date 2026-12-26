(() => {
  const head = document.querySelector('.head');
  const menu = document.querySelector('#mnav');
  const opener = document.querySelector('#menuBtn');
  const closer = document.querySelector('#menuClose');
  const menuMedia = matchMedia('(max-width: 860px)');
  const scroll = () => head.classList.toggle('is-stuck', window.scrollY > 12);
  scroll();
  addEventListener('scroll', scroll, {passive: true});

  const setMenu = (open, returnFocus = true) => {
    if (open === !menu.hidden) return;
    menu.hidden = !open;
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    opener.setAttribute('aria-expanded', String(open));
    for (const element of document.body.children) {
      if (element !== menu && element.tagName !== 'SCRIPT') element.inert = open;
    }
    if (open) closer.focus();
    else if (returnFocus && menuMedia.matches) opener.focus();
  };
  opener.addEventListener('click', () => setMenu(true));
  closer.addEventListener('click', () => setMenu(false));
  menuMedia.addEventListener('change', event => { if (!event.matches) setMenu(false, false); });
  addEventListener('pageshow', () => setMenu(false, false));
  document.addEventListener('keydown', event => {
    if (menu.hidden) return;
    if (event.key === 'Escape') setMenu(false);
    if (event.key === 'Tab') {
      const controls = [...menu.querySelectorAll('button,a')];
      const first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  const lightbox = document.querySelector('#lightbox');
  const enlarged = document.querySelector('#lbImg');
  document.querySelectorAll('.gal__frame').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      enlarged.src = img.currentSrc || img.src;
      enlarged.alt = img.alt;
      lightbox.showModal();
      document.body.classList.add('menu-open');
    });
  });
  document.querySelector('#lbClose').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => document.body.classList.remove('menu-open'));
})();
