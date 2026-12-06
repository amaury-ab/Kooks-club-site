// Kooks Club — interactions

// 0. MAQUETTE NON VALIDÉE : bandeau « non officiel » + pas d'indexation Google.
//    Supprimer ce bloc quand le Kooks Club a validé le site.
(function () {
  const meta = document.createElement('meta');
  meta.name = 'robots'; meta.content = 'noindex, nofollow';
  document.head.appendChild(meta);
  const p = document.createElement('p');
  p.innerHTML = 'Proposition de site pour le Kooks Club, non officielle. Horaires à jour sur <a href="https://www.instagram.com/kooksclubhendaye/" target="_blank" rel="noopener" style="color:inherit">leur Instagram</a>.';
  p.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;width:max-content;max-width:calc(100% - 32px);background:#17191c;color:#fff;font-size:13px;line-height:1.4;padding:8px 16px;border-radius:99px;text-align:center;';
  document.body.appendChild(p);
})();

// 1. Le mot-symbole recule au scroll et laisse apparaître le comptoir.
(function () {
  const hero = document.querySelector('.hero');
  const sticky = document.querySelector('.hero-sticky');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  function update() {
    const max = hero.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    sticky.style.setProperty('--p', p.toFixed(3));
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
})();

// 2. Le formulaire prépare un message WhatsApp pour l'équipe.
(function () {
  const PHONE = '33649824184'; // numéro WhatsApp du Kooks Club, à confirmer
  const form = document.getElementById('form');
  const error = document.getElementById('formError');
  if (!form) return;

  const date = form.querySelector('[name=date]');
  date.min = new Date().toISOString().slice(0, 10);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (!f.get('name') || !f.get('phone') || !f.get('date')) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const jour = new Date(f.get('date') + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const lignes = [
      'Bonjour le Kooks Club !',
      `Demande : ${f.get('type')}`,
      `Pour le ${jour}, quantité : ${f.get('qty')}`,
      `De la part de ${f.get('name')} (${f.get('phone')})`,
      f.get('msg') ? `Message : ${f.get('msg')}` : ''
    ].filter(Boolean);
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lignes.join('\n'))}`, '_blank', 'noopener');
  });
})();
