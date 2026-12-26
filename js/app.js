/* ==========================================================================
   LUXEA — MAIN APPLICATION CONTROLLER
   Handles falling petals, hero auto-scrolling iPhones, horizontal iPhone
   template showcase, 5-card review carousel, 30-template filterable gallery,
   FAQ accordion, WhatsApp enquiry builder, and clean-URL/hash routing.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.LUXEA_CONFIG;
  const templates = window.LUXEA_TEMPLATES || [];
  const filters = window.LUXEA_FILTERS || [];
  const couples = window.LUXEA_COUPLES || {};

  let activeFilter = 'all';
  let searchTerm = '';

  /* ---------- Toast helper ---------- */
  const toastEl = document.getElementById('luxToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  /* ---------- Delicate Falling Flower Petals (low density, non-blocking) ---------- */
  const petalsLayer = document.getElementById('petalsLayer');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (petalsLayer && !reducedMotion) {
    const petalConfigs = [
      { x: 10, color: '#800020', w: 10, h: 13, dur: 17, delay: -2, s1: 28, s2: -18, s3: 14, a: 0.44 },
      { x: 22, color: '#E8C9D0', w: 12, h: 15, dur: 20, delay: -9, s1: -24, s2: 22, s3: -12, a: 0.62 },
      { x: 35, color: '#B86B7C', w: 9, h: 12, dur: 19, delay: -5, s1: 30, s2: -22, s3: 20, a: 0.45 },
      { x: 48, color: '#E8C9D0', w: 11, h: 14, dur: 22, delay: -14, s1: -20, s2: 26, s3: -14, a: 0.56 },
      { x: 56, color: '#800020', w: 9, h: 11, dur: 18, delay: -3, s1: 22, s2: -28, s3: 16, a: 0.36 },
      { x: 69, color: '#D9A7B2', w: 11, h: 14, dur: 21, delay: -11, s1: -26, s2: 18, s3: -10, a: 0.52 },
      { x: 82, color: '#B86B7C', w: 10, h: 13, dur: 19, delay: -7, s1: 24, s2: -20, s3: 12, a: 0.42 },
      { x: 91, color: '#E8C9D0', w: 12, h: 15, dur: 23, delay: -16, s1: -28, s2: 16, s3: -18, a: 0.55 },
      { x: 16, color: '#D9A7B2', w: 8, h: 11, dur: 24, delay: -19, s1: 20, s2: -14, s3: 16, a: 0.46 },
      { x: 43, color: '#9E3A50', w: 9, h: 12, dur: 21, delay: -12, s1: -18, s2: 24, s3: -12, a: 0.34 },
      { x: 75, color: '#E8C9D0', w: 10, h: 13, dur: 20, delay: -4, s1: 26, s2: -18, s3: 10, a: 0.58 },
      { x: 95, color: '#800020', w: 8, h: 10, dur: 22, delay: -15, s1: -22, s2: 14, s3: -10, a: 0.32 }
    ];
    petalsLayer.innerHTML = petalConfigs.map((pt) => (
      `<span class="falling-petal" style="--x:${pt.x}%;--petal-color:${pt.color};--w:${pt.w}px;--h:${pt.h}px;--dur:${pt.dur}s;--delay:${pt.delay}s;--sway1:${pt.s1}px;--sway2:${pt.s2}px;--sway3:${pt.s3}px;--alpha:${pt.a};"></span>`
    )).join('');
  }

  /* ---------- Hydrate central config contact placeholders ---------- */
  const generalWaUrl = cfg.buildWhatsAppUrl(cfg.whatsapp.generalMessage);
  const customWaUrl = cfg.buildWhatsAppUrl(cfg.whatsapp.customMessage);

  document.querySelectorAll('[data-wa-general]').forEach((el) => {
    el.setAttribute('href', generalWaUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-wa-custom]').forEach((el) => {
    el.setAttribute('href', customWaUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  const waDisplay = document.getElementById('contactWaDisplay');
  const footerWa = document.getElementById('footerWa');
  if (waDisplay) waDisplay.textContent = cfg.whatsapp.display;
  if (footerWa) footerWa.textContent = `WhatsApp: ${cfg.whatsapp.display}`;

  const igUrl = cfg.getInstagramUrl();
  const igHandleText = cfg.instagram.handle;
  ['contactIgLink', 'footerIg'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = id === 'footerIg' ? `Instagram: ${igHandleText}` : igHandleText;
    if (igUrl) {
      el.setAttribute('href', igUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    } else {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Replace [INSTAGRAM_HANDLE] in js/config.js to activate your Instagram link.');
      });
    }
  });

  const domainEl = document.getElementById('contactDomainDisplay');
  if (domainEl) domainEl.textContent = cfg.domain.url;
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(cfg.brand.year);

  /* ---------- Header scroll & mobile drawer ---------- */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }, { passive: true });

  const drawer = document.getElementById('mobileDrawer');
  const openMenuBtn = document.getElementById('openMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  if (openMenuBtn) openMenuBtn.addEventListener('click', () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  });
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer || e.target.tagName === 'A') closeDrawer();
  });

  /* ---------- Open preview & couple invite helpers ---------- */
  function openTemplatePreview(template) {
    if (window.history && window.location.protocol !== 'file:') {
      window.history.pushState({ view: 'preview', slug: template.slug }, '', `#preview/${template.slug}`);
    } else {
      window.location.hash = `preview/${template.slug}`;
    }
    window.LuxeaInvitation.open(template, {
      onClose: () => {
        if (window.location.hash.startsWith('#preview/')) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search + '#designs');
        }
      }
    });
  }

  function openCoupleInvitation(slug) {
    const coupleEntry = couples[slug];
    if (!coupleEntry) return false;
    const tpl = templates.find((t) => t.id === coupleEntry.templateId) || templates[0];
    window.LuxeaInvitation.open(tpl, {
      coupleSlug: slug,
      coupleData: coupleEntry,
      onClose: () => {
        if (window.location.pathname.replace(/^\//, '') === slug) {
          window.history.replaceState(null, '', '/');
        } else if (window.location.hash.startsWith('#invite/')) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
    });
    return true;
  }

  /* ---------- Hero Auto-Scrolling iPhone Mockups ---------- */
  function buildMiniInviteHTML(tpl) {
    const p = tpl.palette;
    const eventsHTML = (tpl.events || []).slice(0, 3).map((ev) => `
      <div class="mini-inv-event" style="background:${p.surfaceAlt};border:1px solid ${p.border};">
        <strong style="color:${p.ink};">${ev.name}</strong>
        <span style="color:${p.muted};">${ev.date} · ${ev.time}</span>
      </div>
    `).join('');

    const content = `
      <div class="mini-inv-wrap" style="background:${p.bg};color:${p.ink};">
        <div class="mini-inv-block">
          <span class="mini-inv-kicker" style="color:${p.accent};">${tpl.greeting}</span>
          <div class="mini-inv-names">
            ${tpl.couple.first}
            <span class="mini-inv-amp" style="color:${p.accent};">&amp;</span>
            ${tpl.couple.second}
          </div>
          <p class="mini-inv-text" style="color:${p.muted};">${tpl.family}</p>
          <span class="mini-inv-date-box" style="background:${p.surfaceAlt};border:1px solid ${p.border};color:${p.ink};">${tpl.dateDisplay}</span>
        </div>

        <div class="mini-inv-block" style="padding-top:18px;">
          <div class="mini-inv-art">${window.LuxeaArt.thumbnailSVG(tpl)}</div>
          <p class="mini-inv-text" style="color:${p.muted};">${tpl.message}</p>
        </div>

        <div class="mini-inv-block" style="padding-top:18px;">
          <span class="mini-inv-kicker" style="color:${p.accent};">Event Schedule</span>
          ${eventsHTML}
        </div>

        <div class="mini-inv-block" style="padding-top:18px;padding-bottom:28px;">
          <span class="mini-inv-kicker" style="color:${p.accent};">Venue &amp; RSVP</span>
          <p class="mini-inv-text" style="color:${p.ink};font-weight:600;margin-bottom:4px;">${tpl.venue.name}</p>
          <p class="mini-inv-text" style="color:${p.muted};">${tpl.venue.address}</p>
          <span class="mini-inv-btn" style="background:${p.accent};">RSVP on WhatsApp</span>
        </div>
      </div>
    `;
    // Duplicated twice for a perfectly seamless vertical infinite loop
    return content + content;
  }

  function wireHeroPhone(frameId, trackId, tplId) {
    const frame = document.getElementById(frameId);
    const track = document.getElementById(trackId);
    const tpl = templates.find((t) => t.id === tplId) || templates[0];
    if (!frame || !track || !tpl) return;
    track.innerHTML = buildMiniInviteHTML(tpl);
    const openFn = () => openTemplatePreview(tpl);
    frame.addEventListener('click', openFn);
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFn();
      }
    });
  }

  wireHeroPhone('heroPhoneLeft', 'heroPhoneLeftTrack', '13-noor-e-nikah');
  wireHeroPhone('heroPhoneRight', 'heroPhoneRightTrack', '01-rajmahal-royale');

  /* ---------- Horizontal Left-to-Right iPhone Template Showcase ---------- */
  const showcaseTrack = document.getElementById('showcaseTrack');
  const showcaseShell = document.getElementById('showcaseShell');
  const showcaseViewport = document.getElementById('showcaseViewport');
  const showcasePrev = document.getElementById('showcasePrev');
  const showcaseNext = document.getElementById('showcaseNext');

  if (showcaseTrack) {
    const featured = [
      '01-rajmahal-royale', '07-kasavu-grace', '09-kolam-kalyanam',
      '11-bengali-shubho-bibaho', '12-royal-rajasthani-vivah', '13-noor-e-nikah',
      '14-moonlit-nikah', '16-noor-garden', '19-mehfil-e-ishq',
      '21-phulkari-celebration', '23-chapel-of-love', '26-velvet-envelope',
      '27-the-love-story', '28-wedding-newspaper', '29-celestial-wedding',
      '30-grand-celebration'
    ].map((id) => templates.find((t) => t.id === id)).filter(Boolean);

    const cardHTML = (t) => `
      <div class="showcase-phone-card" data-preview="${t.id}" role="button" tabindex="0" aria-label="Preview ${t.name}">
        <div class="mini-device">
          <div class="mini-device-screen" style="--screen-bg:${t.palette.openingBg};">
            <div class="mini-device-island" aria-hidden="true"></div>
            ${window.LuxeaArt.thumbnailSVG(t)}
          </div>
        </div>
        <h3 class="showcase-card-title">${t.name}</h3>
        <span class="showcase-card-sub">${t.traditionLabel}</span>
      </div>
    `;

    // Duplicate list for seamless infinite left-to-right marquee
    showcaseTrack.innerHTML = featured.map(cardHTML).join('') + featured.map(cardHTML).join('');

    showcaseTrack.addEventListener('click', (e) => {
      const card = e.target.closest('[data-preview]');
      if (!card) return;
      const tpl = templates.find((t) => t.id === card.getAttribute('data-preview'));
      if (tpl) openTemplatePreview(tpl);
    });

    showcaseTrack.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-preview]');
        if (!card) return;
        e.preventDefault();
        const tpl = templates.find((t) => t.id === card.getAttribute('data-preview'));
        if (tpl) openTemplatePreview(tpl);
      }
    });

    // Seamlessly hand off from CSS marquee to manual scroll on arrow click or touch
    const bindManualScroll = (shell, viewport, track, prevBtn, nextBtn, stepPx) => {
      if (!shell || !viewport || !track) return;
      let handedOff = false;
      const handOffToScroll = () => {
        if (handedOff) return;
        handedOff = true;
        const style = window.getComputedStyle(track);
        const matrix = new DOMMatrixReadOnly(style.transform === 'none' ? 'none' : style.transform);
        const currentOffset = -matrix.m41;
        shell.classList.add('is-paused');
        track.style.animation = 'none';
        track.style.transform = 'none';
        viewport.scrollLeft = Math.max(0, currentOffset);
      };
      if (prevBtn) prevBtn.addEventListener('click', () => {
        handOffToScroll();
        viewport.scrollBy({ left: -stepPx, behavior: 'smooth' });
      });
      if (nextBtn) nextBtn.addEventListener('click', () => {
        handOffToScroll();
        viewport.scrollBy({ left: stepPx, behavior: 'smooth' });
      });
      viewport.addEventListener('touchstart', handOffToScroll, { passive: true });
    };

    bindManualScroll(showcaseShell, showcaseViewport, showcaseTrack, showcasePrev, showcaseNext, 260);
    window.__luxeaBindManualScroll = bindManualScroll;
  }

  /* ---------- 5-Card Customer Review Carousel (Demo Content) ---------- */
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsShell = document.getElementById('reviewsShell');
  const reviewsViewport = document.getElementById('reviewsViewport');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');

  if (reviewsTrack) {
    const demoReviews = cfg.demoReviews || [];
    const renderReviewCard = (rev) => `
      <article class="review-card">
        <div>
          <div class="review-top">
            <span class="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span class="review-demo-tag">Demo Sample</span>
          </div>
          <p class="review-quote" style="margin-top:16px;">“${rev.quote}”</p>
        </div>
        <div class="review-author">
          <span class="review-name">${rev.name}</span>
          <span class="review-meta">${rev.date}</span>
        </div>
      </article>
    `;

    // Duplicate 5 cards for seamless left-to-right loop
    reviewsTrack.innerHTML = demoReviews.map(renderReviewCard).join('') + demoReviews.map(renderReviewCard).join('');

    if (window.__luxeaBindManualScroll) {
      window.__luxeaBindManualScroll(reviewsShell, reviewsViewport, reviewsTrack, reviewsPrev, reviewsNext, 360);
    }
  }

  /* ---------- Render filter pills ---------- */
  const filterStrip = document.getElementById('filterStrip');
  filterStrip.innerHTML = filters.map((f) => `
    <button type="button" class="filter-pill ${f.id === activeFilter ? 'is-active' : ''}" data-filter="${f.id}" role="tab" aria-selected="${f.id === activeFilter}">
      ${f.label}
    </button>
  `).join('');

  filterStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.getAttribute('data-filter');
    filterStrip.querySelectorAll('.filter-pill').forEach((p) => {
      const match = p.getAttribute('data-filter') === activeFilter;
      p.classList.toggle('is-active', match);
      p.setAttribute('aria-selected', String(match));
    });
    renderTemplates();
  });

  /* ---------- Search ---------- */
  const searchInput = document.getElementById('templateSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      renderTemplates();
    });
  }

  /* ---------- Render 30 templates grid ---------- */
  const grid = document.getElementById('templateGrid');
  const countEl = document.getElementById('galleryCount');

  function renderTemplates() {
    const filtered = templates.filter((t) => {
      const catMatch = activeFilter === 'all' || t.categories.includes(activeFilter);
      if (!catMatch) return false;
      if (!searchTerm) return true;
      const hay = `${t.number} ${t.name} ${t.traditionLabel} ${t.description} ${t.openingLabel} ${t.categories.join(' ')}`.toLowerCase();
      return hay.includes(searchTerm);
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${templates.length} designs`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <p style="font-family:var(--font-display);font-size:1.6rem;margin:0 0 8px;color:var(--ink);">No matching designs found</p>
        <p style="margin:0 0 18px;">Try another keyword or clear your filter to browse all 30 original invitations.</p>
        <button type="button" class="btn btn-outline btn-sm" id="resetFiltersBtn">Show All 30 Designs</button>
      </div>`;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeFilter = 'all';
          searchTerm = '';
          if (searchInput) searchInput.value = '';
          filterStrip.querySelectorAll('.filter-pill').forEach((p) => {
            p.classList.toggle('is-active', p.getAttribute('data-filter') === 'all');
          });
          renderTemplates();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map((t) => {
      const orderUrl = cfg.buildWhatsAppUrl(cfg.templateOrderMessage(t));
      return `
        <article class="tpl-card" data-template-id="${t.id}">
          <div class="tpl-media" data-preview="${t.id}" role="button" tabindex="0" aria-label="Preview ${t.name}">
            <span class="tpl-num-badge">NO. ${t.number} · ${t.traditionLabel.split(' ')[0]}</span>
            <span class="tpl-new-badge">✦ LIVE</span>
            <div class="tpl-card-phone">
              <div class="tpl-card-phone-screen" style="--screen-bg:${t.palette.openingBg};">
                <div class="tpl-card-phone-island" aria-hidden="true"></div>
                ${window.LuxeaArt.thumbnailSVG(t)}
              </div>
            </div>
            <span class="tpl-open-badge">👁 Preview</span>
          </div>
          <div class="tpl-body">
            <div class="tpl-title-row">
              <h3 class="tpl-name">${t.name}</h3>
              <span class="tpl-swatches" aria-hidden="true">
                <span class="tpl-swatch" style="background:${t.palette.accent};"></span>
                <span class="tpl-swatch" style="background:${t.palette.accent2 || t.palette.bg};"></span>
              </span>
            </div>
            <p class="tpl-desc">${t.description}</p>
            <div class="tpl-highlights">
              <span class="tpl-chip">✓ ${t.openingLabel}</span>
              <span class="tpl-chip">✓ Multi-Event</span>
              <span class="tpl-chip">✓ Live Countdown</span>
              <span class="tpl-chip">✓ WhatsApp RSVP</span>
            </div>
            <div class="tpl-actions">
              <button type="button" class="btn btn-outline btn-sm" data-preview="${t.id}">Live demo</button>
              <a href="${orderUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Select Design →</a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-preview]');
    if (!trigger) return;
    const tpl = templates.find((t) => t.id === trigger.getAttribute('data-preview'));
    if (tpl) openTemplatePreview(tpl);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('[data-preview]');
      if (!trigger) return;
      e.preventDefault();
      const tpl = templates.find((t) => t.id === trigger.getAttribute('data-preview'));
      if (tpl) openTemplatePreview(tpl);
    }
  });

  renderTemplates();

  /* Populate enquiry dropdown with all 30 templates */
  const eqSelect = document.getElementById('eqTemplate');
  if (eqSelect) {
    templates.forEach((t) => {
      const opt = document.createElement('option');
      opt.value = `${t.number} — ${t.name}`;
      opt.textContent = `${t.number} — ${t.name} (${t.traditionLabel})`;
      eqSelect.appendChild(opt);
    });
  }

  /* ---------- Sample Personalised Couple Links ---------- */
  const linksGrid = document.getElementById('coupleLinksGrid');
  if (linksGrid) {
    const baseDisplay = cfg.domain.exampleBase;
    linksGrid.innerHTML = Object.keys(couples).map((slug) => {
      const c = couples[slug];
      const tpl = templates.find((t) => t.id === c.templateId);
      return `
        <div class="couple-link-card reveal">
          <span class="couple-slug-pill">${baseDisplay}/${slug}</span>
          <h3>${c.couple.first} &amp; ${c.couple.second}</h3>
          <p style="font-size:0.86rem;color:var(--muted);margin:0;">Template ${tpl ? `${tpl.number} · ${tpl.name}` : ''}<br>${c.dateDisplay}</p>
          <button type="button" class="btn btn-outline btn-sm" data-couple-slug="${slug}" style="margin-top:8px;">Open Live Invite</button>
        </div>
      `;
    }).join('');

    linksGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-couple-slug]');
      if (!btn) return;
      const slug = btn.getAttribute('data-couple-slug');
      window.location.hash = `invite/${slug}`;
      openCoupleInvitation(slug);
    });
  }

  /* ---------- 12-Step Ordering Process ---------- */
  const steps = [
    ['Visit Luxea', 'Explore our serene luxury atelier experience on any phone or desktop.'],
    ['Browse 30 Designs', 'Filter by tradition, wedding ceremony, style, or opening animation.'],
    ['Open a Live Preview', 'Experience the real interactive opening and full scrolling invitation.'],
    ['Choose Your Template', 'Pick the design that best reflects your love story and family heritage.'],
    ['Tap Order on WhatsApp', 'WhatsApp opens instantly with your chosen template number and name.'],
    ['Share Wedding Details', 'Send us your wording, dates, venues, ceremonies, photos, and song choice.'],
    ['Luxea Personalises It', 'Our atelier crafts every section, language script, map link, and animation.'],
    ['Private Preview Link', 'You receive a private link to inspect on your own phone first.'],
    ['Review & Approve', 'Request refinements until every single detail feels just right.'],
    ['Invitation Goes Live', 'Your wedding link is published cleanly and optimised for mobile sharing.'],
    ['Receive Your Link & QR', 'Get your personalised URL and scannable QR code for printed inserts.'],
    ['Share With Everyone', 'Send effortlessly via WhatsApp, Instagram, SMS, or email.']
  ];

  const stepsGrid = document.getElementById('stepsGrid');
  if (stepsGrid) {
    stepsGrid.innerHTML = steps.map(([title, desc], i) => `
      <div class="step-card reveal">
        <span class="step-idx">${String(i + 1).padStart(2, '0')}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
    `).join('');
  }

  /* ---------- Advanced Features Matrix ---------- */
  const features = [
    ['Unique Link Per Couple', 'Clean personalised URLs ready for your custom domain via Netlify/Vercel rewrites.'],
    ['Multiple Events in One Link', 'Separate cards for Mehendi, Haldi, Sangeet, Nikah, Vivah, Anand Karaj, and Reception.'],
    ['Live Countdown', 'Days, hours, minutes, and seconds that gracefully transition on the wedding day.'],
    ['Google Maps Directions', 'Direct navigation links for every ceremony and reception venue.'],
    ['WhatsApp RSVP', 'Prefilled guest reply buttons with attending, wishes, and regret options.'],
    ['Optional Background Music', 'User-controlled play/pause/mute dock — never auto-plays unexpectedly.'],
    ['Multilingual Scripts', 'Beautiful typography for Malayalam, Hindi, Tamil, Urdu, Punjabi, and Bengali.'],
    ['Scannable QR Code', 'Built-in zero-dependency QR code generator ready for print or sharing.'],
    ['Photo Gallery & Timeline', 'Showcase engagement portraits and your relationship story gracefully.'],
    ['Custom Themes & Typography', 'Colours, wording, and fonts refined to match your wedding palette.'],
    ['Private Preview Approval', 'Approve your personalised link before sharing with guests.'],
    ['Save-the-Date & Video', 'Optional matching Save-the-Date card or short vertical invitation video add-on.']
  ];

  const featuresGrid = document.getElementById('featuresGrid');
  if (featuresGrid) {
    featuresGrid.innerHTML = features.map(([h, p]) => `
      <div class="feature-tile reveal">
        <h3>${h}</h3>
        <p>${p}</p>
      </div>
    `).join('');
  }

  /* ---------- Packages ---------- */
  const pkgGrid = document.getElementById('packagesGrid');
  if (pkgGrid) {
    pkgGrid.innerHTML = cfg.packages.map((pkg) => `
      <article class="pkg-card ${pkg.featured ? 'is-featured' : ''} reveal">
        <span class="pkg-badge">${pkg.badge}</span>
        <h3 class="pkg-name">${pkg.name}</h3>
        <p class="pkg-tagline">${pkg.tagline}</p>
        <div class="pkg-price">${pkg.price}</div>
        <p class="pkg-note">${pkg.priceNote}</p>
        <ul class="pkg-list">
          ${pkg.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        <a href="${cfg.buildWhatsAppUrl(pkg.whatsappMessage)}" target="_blank" rel="noopener noreferrer" class="btn ${pkg.featured ? 'btn-primary' : 'btn-outline'}" style="width:100%;">
          ${pkg.ctaLabel}
        </a>
      </article>
    `).join('');
  }

  /* ---------- FAQ Accordion ---------- */
  const faqs = [
    ['What is a digital wedding invitation website?', 'Instead of sending a static image or PDF, Luxea creates a private, animated wedding website accessible via a single link. Guests open it to enjoy an interactive opening animation, music, ceremony schedules, maps, photos, countdown, and WhatsApp RSVP.'],
    ['How does Luxea work?', 'Browse our 30 designs, preview your favourites live, and tap Select Design to message us on WhatsApp. Share your wedding details and photos, review your private preview link, approve it, and share your live URL with family and friends.'],
    ['How do I choose a template?', 'Use the tradition and event filters above to narrow down designs, then tap Preview to experience each template’s unique opening animation and scrolling layout before deciding.'],
    ['Can I customise the invitation?', 'Yes. Names, family wording, ceremony schedules, dates, venues, language scripts, colours, and photos are personalised for every couple.'],
    ['Can I add photos and music?', 'Yes. You can include engagement or pre-wedding photographs and select a background song. Music is always user-controlled with play, pause, and mute buttons so guests are never surprised by unexpected audio.'],
    ['Can I include multiple wedding events?', 'Yes. Multi-day celebrations such as Haldi, Mehendi, Sangeet, Nikah, Vivah, Anand Karaj, Walima, and Reception can each have their own time, venue, dress code, and Google Maps link under one website.'],
    ['Can guests open it on WhatsApp?', 'Yes. Every invitation is built mobile-first specifically for WhatsApp sharing on iPhones and Android devices.'],
    ['Do guests need to install an app?', 'No. Your invitation opens instantly in any mobile or desktop web browser with zero downloads or sign-ups.'],
    ['Can I add Google Maps directions?', 'Yes. Every venue and individual ceremony includes a direct Open Directions button that launches Google Maps navigation.'],
    ['Can I update details after sharing?', 'Yes. Timing changes, venue refinements, or added photos can be updated on your live link without resending a new PDF — exact edit terms are confirmed in your package.'],
    ['Can I order from outside India?', 'Yes. Couples worldwide can order via WhatsApp and share links internationally with guests in any time zone.'],
    ['How long does it take to prepare?', 'Standard template personalisations are prepared swiftly once we receive your complete wedding details and photos. Bespoke custom illustrations take longer — we confirm your exact timeline on WhatsApp before starting.'],
    ['Can I get a private preview?', 'Yes. You always receive a private preview link to review on your phone and approve every word before your invitation goes live.'],
    ['How do I order?', 'Simply tap Select Design on any template, choose a package, or fill out the enquiry form below. It opens WhatsApp with your message neatly prefilled.'],
    ['Can I get a QR code?', 'Yes. Every invitation includes a built-in scannable QR code that you can place on printed keepsake cards, welcome boards, or WhatsApp graphics.'],
    ['Can Luxea create an invitation video?', 'Short vertical invitation videos for WhatsApp Status or Instagram Reels can be requested as an add-on with your digital invitation — message us on WhatsApp for availability.']
  ];

  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = faqs.map(([q, a]) => `
      <div class="faq-item">
        <button type="button" class="faq-q" aria-expanded="false">
          <span>${q}</span>
          <span aria-hidden="true">+</span>
        </button>
        <div class="faq-a"><p>${a}</p></div>
      </div>
    `).join('');

    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-q');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- Custom Enquiry Form -> WhatsApp ---------- */
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const names = document.getElementById('eqNames').value.trim();
      const date = document.getElementById('eqDate').value.trim();
      const tpl = document.getElementById('eqTemplate').value;
      const pkg = document.getElementById('eqPackage').value;
      const notes = document.getElementById('eqNotes').value.trim();

      const msg = [
        'Hello Luxea! I would like to enquire about a personalised digital wedding invitation.',
        '',
        `Couple: ${names || 'To be shared'}`,
        date ? `Tentative Date: ${date}` : '',
        `Design: ${tpl}`,
        `Package Interest: ${pkg}`,
        notes ? `Notes: ${notes}` : '',
        '',
        'Please share pricing, hosting terms, and next steps.'
      ].filter(Boolean).join('\n');

      const url = cfg.buildWhatsAppUrl(msg);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Deep-link Routing (#preview/slug, #invite/slug, or /couple-slug) ---------- */
  function handleInitialRoute() {
    const hash = window.location.hash || '';
    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '');

    if (hash.startsWith('#preview/')) {
      const slug = hash.replace('#preview/', '');
      const tpl = templates.find((t) => t.slug === slug || t.id === slug);
      if (tpl) {
        window.LuxeaInvitation.open(tpl, {
          onClose: () => window.history.replaceState(null, '', window.location.pathname + '#designs')
        });
        return;
      }
    }

    if (hash.startsWith('#invite/')) {
      const slug = hash.replace('#invite/', '');
      if (openCoupleInvitation(slug)) return;
    }

    if (pathSlug && couples[pathSlug]) {
      openCoupleInvitation(pathSlug);
    }
  }

  handleInitialRoute();
});
