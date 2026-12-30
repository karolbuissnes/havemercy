  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const name = document.getElementById('imie').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('temat').value.trim() || 'Zapytanie ze strony RACH-MET';
    const message = document.getElementById('wiadomosc').value.trim();
    const body = 'Imię i nazwisko: ' + name + '\nE-mail: ' + email + '\n\n' + message;
    window.location.href = 'mailto:biuro@rachmet.pl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    formStatus.textContent = 'Otwieram program pocztowy z przygotowaną wiadomością…';
  });

  // ---- Certificate lightbox / slider ----
  const certs = [
    { full: 'images/certyfikat-ksiegowy-mf-full.jpg', title: 'Certyfikat Księgowy Ministra Finansów' },
    { full: 'images/kurs-glownych-ksiegowych-skwp-full.jpg', title: 'Kurs dla kandydatów na głównych księgowych — Stowarzyszenie Księgowych w Polsce, Toruń' },
    { full: 'images/swiadectwo-sggw-rachunkowosc-full.jpg', title: 'Studia podyplomowe z rachunkowości — SGGW w Warszawie' },
    { full: 'images/swiadectwo-wsb-torun-podatki-full.jpg', title: 'Studia podyplomowe z podatków — Wyższa Szkoła Bankowa w Toruniu' },
    { full: 'images/zaswiadczenie-vat-wsb-torun-full.jpg', title: 'Szkolenie: Podatek VAT — praktyczne aspekty (WSB Toruń)' },
    { full: 'images/certyfikat-akademia-parp-full.jpg', title: 'Certyfikat Akademii PARP — Jak założyć własną firmę?' },
    { full: 'images/polisa-oc-biura-rachunkowego-full.jpg', title: 'Polisa OC biura rachunkowego (PZU)' }
  ];

  const certTiles = document.querySelectorAll('.cert-tile');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let certIndex = 0;

  function updateLightbox() {
    const cert = certs[certIndex];
    lightboxImg.src = cert.full;
    lightboxImg.alt = cert.title;
    lightboxCaption.textContent = cert.title;
    lightboxCounter.textContent = (certIndex + 1) + ' / ' + certs.length;
  }
  function openLightbox(i) {
    certIndex = i;
    updateLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function showPrev() { certIndex = (certIndex - 1 + certs.length) % certs.length; updateLightbox(); }
  function showNext() { certIndex = (certIndex + 1) % certs.length; updateLightbox(); }

  certTiles.forEach((tile) => {
    tile.addEventListener('click', () => openLightbox(parseInt(tile.dataset.index, 10)));
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  // basic touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) { dx > 0 ? showPrev() : showNext(); }
  }, { passive: true });