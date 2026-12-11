/* ===================================================================
   LÉ VANTAGE — SITE BEHAVIOR
   ===================================================================
   Page logic only. Business info and content live in data.js (loaded
   before this file, so CONFIG / MENU / AMENITIES / EXPERIENCE are
   already available here). No build step, no dependencies — plain
   static JS. Everything rendered from these arrays is fixed content
   from the site owner, not visitor input, so template-literal HTML
   building below is safe as-is; if a form or any visitor-supplied
   text is ever added, sanitize/validate it before it touches the DOM
   rather than adding it to these trusted arrays.
   =================================================================== */

    /* ---------- RENDER: MENU TABS & PANELS (from MENU in data.js) ---------- */
  const tabsEl = document.getElementById('tabs');
  const stageEl = document.getElementById('stage');
  MENU.forEach((cat, i) => {
    const tab = document.createElement('button');
    tab.className = 'tab';
    tab.textContent = cat.label;
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.setAttribute('aria-controls', 'panel-' + cat.id);
    tab.id = 'tab-' + cat.id;
    tab.addEventListener('click', () => showCategory(cat.id));
    tabsEl.appendChild(tab);

    const panel = document.createElement('div');
    panel.className = 'menu-panel' + (i === 0 ? ' is-active' : '');
    panel.id = 'panel-' + cat.id;
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby','tab-' + cat.id);

    const itemsHTML = cat.items.map(it => `
      <div class="menu-item">
        <div>
          <span class="menu-item-name">${it.n}</span>
          ${it.note ? `<span class="menu-item-note">${it.note}</span>` : ''}
        </div>
        <div class="menu-item-price">&#8377;${it.p}</div>
      </div>
    `).join('');

    panel.innerHTML = `
      <div class="menu-photo">
        <img src="${cat.photo}" alt="${cat.alt}" loading="lazy">
        <div class="menu-stamp"><img src="assets/monogram.png" alt="LÉ Café monogram"></div>
      </div>
      <div class="menu-list">
        <div class="menu-list-title script">${cat.label}</div>
        ${itemsHTML}
      </div>
    `;
    stageEl.appendChild(panel);
  });
  function showCategory(id){
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.id === 'tab-' + id ? 'true' : 'false'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.toggle('is-active', p.id === 'panel-' + id));
  }

  /* ---------- RENDER: AMENITIES TICKER (from AMENITIES in data.js) ---------- */
  const ticker = document.getElementById('ticker');
  const tHTML = AMENITIES.map(a => `<span><em>&#9670;</em>${a}</span>`).join('');
  ticker.innerHTML = tHTML + tHTML;

  /* ---------- RENDER: EXPERIENCE GRID (from EXPERIENCE in data.js) ---------- */
  const expGrid = document.getElementById('expGrid');
  expGrid.innerHTML = EXPERIENCE.map(col => `
    <div class="exp-col">
      <h3>${col.h}</h3>
      <ul>${col.items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
  `).join('');

/* ---------- INTRO ---------- */
  const intro = document.getElementById('intro');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = sessionStorage.getItem('lv_intro_seen');
  document.documentElement.classList.add('lock');

  function dismissIntro(){
    intro.classList.add('hide');
    document.documentElement.classList.remove('lock');
    sessionStorage.setItem('lv_intro_seen','1');
  }
  if (seen || reduced){
    intro.style.transition = 'none';
    dismissIntro();
  } else {
    intro.addEventListener('click', dismissIntro);
    setTimeout(dismissIntro, 3400);
  }

  /* ---------- MOBILE NAV ---------- */
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  burger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.classList.toggle('lock', open);
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded','false');
    document.documentElement.classList.remove('lock');
  }));

  /* ---------- NAV SCROLL STATE ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, {passive:true});

  /* ---------- HERO PARALLAX ---------- */
  const heroBg = document.getElementById('heroBg');
  if (!reduced && window.matchMedia('(pointer:fine)').matches){
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - .5) * 14;
      const y = (e.clientY / window.innerHeight - .5) * 14;
      heroBg.style.transform = `scale(1.045) translate(${x}px, ${y}px)`;
    }, {passive:true});
  }

  /* ---------- TILT CARD (depth) ---------- */
  const tilt = document.getElementById('tiltCard');
  if (tilt && !reduced && window.matchMedia('(pointer:fine)').matches){
    document.addEventListener('mousemove', (e) => {
      const r = tilt.getBoundingClientRect();
      const cx = r.left + r.width/2, cy = r.top + r.height/2;
      const dx = (e.clientX - cx) / 40, dy = (e.clientY - cy) / 40;
      const rx = Math.max(-8, Math.min(8, -dy));
      const ry = Math.max(-8, Math.min(8, dx));
      tilt.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, {passive:true});
  }

  /* ---------- SCROLL REVEALS ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-in'); });
  }, {threshold:.16});
  document.querySelectorAll('.reveal, .reveal-scale').forEach(el => io.observe(el));

  /* ---------- LIGHTBOX (The Space gallery) ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbCount = document.getElementById('lbCount');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const spaceItems = Array.from(document.querySelectorAll('.space-item'));
  const photos = spaceItems.map(el => {
    const img = el.querySelector('img');
    const cap = el.querySelector('.cap');
    return { src: img.getAttribute('src'), alt: img.getAttribute('alt'), cap: cap ? cap.textContent : '' };
  });
  let lbIndex = 0;
  let lastFocused = null;

  function openLightbox(i){
    lbIndex = i;
    renderLightbox();
    lastFocused = document.activeElement;
    lightbox.classList.add('open');
    document.documentElement.classList.add('lock');
    lbClose.focus();
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.documentElement.classList.remove('lock');
    if (lastFocused) lastFocused.focus();
  }
  function renderLightbox(){
    const p = photos[lbIndex];
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCap.textContent = p.cap;
    lbCount.textContent = (lbIndex + 1) + ' / ' + photos.length;
  }
  function showNext(){ lbIndex = (lbIndex + 1) % photos.length; renderLightbox(); }
  function showPrev(){ lbIndex = (lbIndex - 1 + photos.length) % photos.length; renderLightbox(); }

  spaceItems.forEach((el, i) => {
    el.addEventListener('click', () => openLightbox(i));
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'View larger: ' + (photos[i].cap || photos[i].alt));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', showNext);
  lbPrev.addEventListener('click', showPrev);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
  // touch swipe
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) { dx < 0 ? showNext() : showPrev(); }
  }, {passive:true});


/* ---------- RESERVATION (local-only, no storage) ---------- */
(() => {
 const modal=document.getElementById('reservationModal'), btn=document.getElementById('reserveBtn'), form=document.getElementById('reservationForm');
 if(!modal||!btn||!form) return;
 const error=document.getElementById('reservationError'), wrap=document.getElementById('reservationFormWrap'), success=document.getElementById('reservationSuccess'), summary=document.getElementById('reservationSummary');
 let previousFocus=null;
 const open=()=>{previousFocus=document.activeElement;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.documentElement.classList.add('lock');setTimeout(()=>form.elements.name.focus(),0)};
 const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.documentElement.classList.remove('lock');if(previousFocus)previousFocus.focus();};
 btn.addEventListener('click',open); modal.querySelectorAll('[data-reserve-close]').forEach(el=>el.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close();});
 const date=form.elements.date; date.min=new Date().toISOString().slice(0,10);
 form.addEventListener('submit',e=>{e.preventDefault(); error.textContent=''; if(!form.checkValidity()){error.textContent='Please complete all required fields.';form.reportValidity();return;}
  const fd=new FormData(form); const vals=Object.fromEntries(fd.entries());
  const lines=[`Name: ${vals.name}`,`Phone: ${vals.phone}`,`Date: ${vals.date}`,`Time: ${vals.time}`,`Guests: ${vals.guests}`,`Seating: ${vals.seating}`]; if(vals.requests.trim()) lines.push(`Request: ${vals.requests.trim()}`);
  const message=`Hello LÉ VANTAGE, I’d like to request a reservation:\n\n${lines.join('\n')}\n\nThank you!`;
  const waUrl=`https://wa.me/919121191782?text=${encodeURIComponent(message)}`;
  const waLink=document.getElementById('reservationWhatsApp'); waLink.href=waUrl;
  summary.textContent=lines.join('\n')+'\n\nTap below to send this request on WhatsApp.';
  wrap.hidden=true; success.hidden=false;
  window.open(waUrl,'_blank','noopener');
 });
 document.getElementById('reservationBack').addEventListener('click',()=>{success.hidden=true;wrap.hidden=false;form.elements.name.focus();});
})();
