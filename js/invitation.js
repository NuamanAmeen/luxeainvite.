/* ==========================================================================
   LUXEA — REUSABLE WEDDING INVITATION EXPERIENCE RENDERER
   Renders all 11 invitation sections, live countdown, multilingual switcher,
   multi-event schedule, gallery plates, Google Maps links, WhatsApp RSVP,
   floating music dock, QR code sharing, and interactive opening replay.
   ========================================================================== */

window.LuxeaInvitation = (function () {
  let activeShell = null;
  let countdownTimer = null;

  function mergeCoupleData(template, coupleOverride) {
    const base = {
      couple: template.couple,
      greeting: template.greeting,
      family: template.family,
      message: template.message,
      dateISO: template.dateISO,
      dateDisplay: template.dateDisplay,
      timeDisplay: template.timeDisplay,
      venue: template.venue,
      events: template.events || [],
      story: template.story || [],
      closing: template.closing,
      sacredNote: template.sacredNote || '',
      multilingual: template.multilingual || null,
      rsvpMessage: null,
      gallery: null,
      musicUrl: null
    };
    return coupleOverride ? Object.assign(base, coupleOverride) : base;
  }

  function applyThemeVars(el, t) {
    const p = t.palette;
    el.style.setProperty('--inv-bg', p.bg);
    el.style.setProperty('--inv-surface', p.surface);
    el.style.setProperty('--inv-surface-alt', p.surfaceAlt);
    el.style.setProperty('--inv-ink', p.ink);
    el.style.setProperty('--inv-muted', p.muted);
    el.style.setProperty('--inv-accent', p.accent);
    el.style.setProperty('--inv-accent2', p.accent2 || p.accent);
    el.style.setProperty('--inv-accent-soft', p.accentSoft);
    el.style.setProperty('--inv-border', p.border);
    el.style.setProperty('--inv-topbar-bg', p.isDark ? 'rgba(14, 18, 28, 0.92)' : 'rgba(251, 248, 242, 0.92)');
    el.style.setProperty('--inv-display', `'${t.fonts.display}', Georgia, serif`);
    el.style.setProperty('--inv-body', `'${t.fonts.body}', system-ui, sans-serif`);
  }

  function buildCountdownHTML(targetISO) {
    return `
      <div class="inv-countdown" data-countdown="${targetISO}">
        <div class="inv-cd-box"><span class="inv-cd-num" data-cd="d">--</span><span class="inv-cd-lbl">Days</span></div>
        <div class="inv-cd-box"><span class="inv-cd-num" data-cd="h">--</span><span class="inv-cd-lbl">Hours</span></div>
        <div class="inv-cd-box"><span class="inv-cd-num" data-cd="m">--</span><span class="inv-cd-lbl">Minutes</span></div>
        <div class="inv-cd-box"><span class="inv-cd-num" data-cd="s">--</span><span class="inv-cd-lbl">Seconds</span></div>
      </div>
      <div class="inv-cd-passed" data-cd-passed hidden>Celebrating our happily ever after today.</div>
    `;
  }

  function startCountdown(shell, targetISO) {
    if (countdownTimer) clearInterval(countdownTimer);
    const target = new Date(targetISO).getTime();
    const wrap = shell.querySelector('[data-countdown]');
    const passed = shell.querySelector('[data-cd-passed]');
    if (!wrap || isNaN(target)) return;

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        wrap.hidden = true;
        if (passed) passed.hidden = false;
        clearInterval(countdownTimer);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      wrap.querySelector('[data-cd="d"]').textContent = String(d).padStart(2, '0');
      wrap.querySelector('[data-cd="h"]').textContent = String(h).padStart(2, '0');
      wrap.querySelector('[data-cd="m"]').textContent = String(m).padStart(2, '0');
      wrap.querySelector('[data-cd="s"]').textContent = String(s).padStart(2, '0');
    }

    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  function buildShareUrl(template, coupleSlug) {
    const cfg = window.LUXEA_CONFIG;
    const base = cfg.getShareBaseUrl();
    if (coupleSlug) return `${base}/${coupleSlug}`;
    return `${base}/#preview/${template.slug}`;
  }

  function open(template, opts) {
    close();
    const options = opts || {};
    const cfg = window.LUXEA_CONFIG;
    const data = mergeCoupleData(template, options.coupleData);
    const isCustomerLink = Boolean(options.coupleSlug);
    const orderUrl = cfg.buildWhatsAppUrl(cfg.templateOrderMessage(template));
    const shareUrl = buildShareUrl(template, options.coupleSlug);
    const qrSVG = window.LuxeaQR.toSVG(shareUrl, { size: 156, fg: template.palette.isDark ? '#181414' : template.palette.ink, bg: '#FFFFFF' });

    const defaultRsvp = data.rsvpMessage || `Hello, I received the wedding invitation of ${data.couple.first} and ${data.couple.second}. I am happy to confirm my attendance.`;
    const declineRsvp = `Hello, thank you for inviting me to the wedding of ${data.couple.first} and ${data.couple.second}. I regret that I cannot attend, and send my warmest blessings.`;
    const wishRsvp = `Warmest congratulations and blessings to ${data.couple.first} and ${data.couple.second} on your wedding celebration!`;

    const shell = document.createElement('div');
    shell.className = `inv-shell inv-shell--${template.layoutVariant}`;
    applyThemeVars(shell, template);
    shell.setAttribute('role', 'region');
    shell.setAttribute('aria-label', `${data.couple.first} and ${data.couple.second} Wedding Invitation`);

    const langKeys = data.multilingual ? Object.keys(data.multilingual) : [];
    const langBarHTML = langKeys.length > 1
      ? `<div class="inv-lang-bar" role="tablist" aria-label="Invitation language">
          ${langKeys.map((k, idx) => `<button type="button" class="inv-lang-btn ${idx === 0 ? 'is-active' : ''}" data-lang="${k}">${data.multilingual[k].label}</button>`).join('')}
        </div>`
      : '';

    const cornersHTML = ['royal-framed', 'temple-scroll', 'garden-botanical'].includes(template.layoutVariant)
      ? `<span class="inv-corner inv-corner--tl">${window.LuxeaArt.corner(template.palette.accent2)}</span>
         <span class="inv-corner inv-corner--tr">${window.LuxeaArt.corner(template.palette.accent2)}</span>
         <span class="inv-corner inv-corner--bl">${window.LuxeaArt.corner(template.palette.accent2)}</span>
         <span class="inv-corner inv-corner--br">${window.LuxeaArt.corner(template.palette.accent2)}</span>`
      : '';

    const dividerStyle = ['newspaper', 'minimal-center'].includes(template.layoutVariant)
      ? 'minimal'
      : ['muslim', 'sikh'].some((c) => template.categories.includes(c))
      ? 'geometric'
      : 'floral';

    const galleryHTML = [
      { label: `${data.couple.first} & ${data.couple.second}` },
      { label: 'Save the Date Keepsake' },
      { label: data.venue.name }
    ].map((item, i) => window.LuxeaArt.galleryPlate(template, item.label, i)).join('');

    shell.innerHTML = `
      <div class="inv-topbar">
        <div class="inv-topbar-left">
          <button type="button" class="inv-top-btn" data-action="close">← ${isCustomerLink ? 'Luxea Home' : 'Back to Gallery'}</button>
          <span class="inv-top-meta">No. ${template.number} · ${template.name}</span>
        </div>
        <div class="inv-topbar-right">
          <button type="button" class="inv-top-btn" data-action="replay">↻ Replay Intro</button>
          ${!isCustomerLink ? `<a href="${orderUrl}" target="_blank" rel="noopener noreferrer" class="inv-top-btn inv-top-btn--primary">Select This Design</a>` : ''}
        </div>
      </div>

      <main class="inv-canvas">
        <div class="inv-card-frame">
          ${cornersHTML}

          <!-- Section 1–4: Couple Names, Message, Family, Date & Time -->
          <section class="inv-sec inv-hero">
            <div class="inv-hero-inner">
              ${langBarHTML}
              ${template.layoutVariant === 'garden-botanical' ? window.LuxeaArt.floralSpray(template.palette.accent, template.palette.accent2) : ''}
              <p class="inv-greeting" data-i18n-greeting>${data.greeting}</p>
              <h1 class="inv-couple-names">
                <span>${data.couple.first}</span>
                <span class="inv-amp">&amp;</span>
                <span>${data.couple.second}</span>
              </h1>
              ${window.LuxeaArt.divider(template.palette.accent2, dividerStyle)}
              <p class="inv-family">${data.family}</p>
              <p class="inv-lead-msg" data-i18n-msg>${data.message}</p>
              <div class="inv-hero-date-pill">
                <span class="inv-hero-date-main">${data.dateDisplay}</span>
                <span class="inv-hero-date-sub">${data.timeDisplay}</span>
              </div>
              ${data.sacredNote ? `<p class="inv-sacred-note">Note: ${data.sacredNote}</p>` : ''}
            </div>
          </section>

          <!-- Section 5: Live Countdown -->
          <section class="inv-sec">
            <span class="inv-eyebrow">Counting Every Moment</span>
            <h2 class="inv-heading">Until We Celebrate Together</h2>
            ${buildCountdownHTML(data.dateISO)}
          </section>

          <!-- Section 6: Event Schedule -->
          <section class="inv-sec">
            <span class="inv-eyebrow">Celebration Schedule</span>
            <h2 class="inv-heading">${template.traditionLabel}</h2>
            ${window.LuxeaArt.divider(template.palette.accent2, dividerStyle)}
            <div class="inv-events-grid">
              ${data.events.map((ev) => `
                <article class="inv-event-card">
                  <div>
                    <div class="inv-event-date">${ev.date} · ${ev.time}</div>
                    <h3 class="inv-event-name">${ev.name}</h3>
                    <p class="inv-event-meta"><strong>${ev.venue}</strong><br>${ev.desc}</p>
                    ${ev.dress ? `<span class="inv-event-dress">Attire: ${ev.dress}</span>` : ''}
                  </div>
                  <a href="${ev.mapsUrl || data.venue.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inv-link-btn">Open Directions ↗</a>
                </article>
              `).join('')}
            </div>
          </section>

          <!-- Section 7: Love Story & Couple Gallery Plates -->
          <section class="inv-sec">
            <span class="inv-eyebrow">Our Story &amp; Keepsakes</span>
            <h2 class="inv-heading">Moments Along the Way</h2>
            ${data.story.length ? `
              <div class="inv-timeline">
                ${data.story.map((st) => `
                  <div class="inv-story-item">
                    <span class="inv-story-year">${st.year}</span>
                    <h3 class="inv-story-title">${st.title}</h3>
                    <p class="inv-story-text">${st.text}</p>
                  </div>
                `).join('')}
              </div>
            ` : ''}
            <div class="inv-gallery-grid">
              ${galleryHTML}
            </div>
            <p class="inv-sacred-note">Sample artwork shown here — personalised invitations feature your real engagement &amp; pre-wedding photographs.</p>
          </section>

          <!-- Section 8: Venue & Directions -->
          <section class="inv-sec">
            <span class="inv-eyebrow">The Venue</span>
            <h2 class="inv-heading">Join Us Here</h2>
            <div class="inv-venue-card">
              <h3 class="inv-venue-name">${data.venue.name}</h3>
              <p class="inv-venue-addr">${data.venue.address}</p>
              <div class="inv-btn-row">
                <a href="${data.venue.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inv-btn inv-btn--solid">Open Google Maps Directions</a>
              </div>
            </div>
          </section>

          <!-- Section 9: WhatsApp RSVP -->
          <section class="inv-sec">
            <span class="inv-eyebrow">Kindly Respond</span>
            <h2 class="inv-heading">RSVP on WhatsApp</h2>
            <p class="inv-family">Select your reply below to open a prefilled WhatsApp message instantly — no app download or login required for guests.</p>
            <div class="inv-rsvp-options" role="group" aria-label="RSVP response choice">
              <button type="button" class="inv-rsvp-chip is-selected" data-rsvp-msg="${encodeURIComponent(defaultRsvp)}">Joyfully Attending</button>
              <button type="button" class="inv-rsvp-chip" data-rsvp-msg="${encodeURIComponent(wishRsvp)}">Sending Blessings</button>
              <button type="button" class="inv-rsvp-chip" data-rsvp-msg="${encodeURIComponent(declineRsvp)}">Regretfully Unable</button>
            </div>
            <div class="inv-btn-row">
              <a href="${cfg.buildWhatsAppUrl(defaultRsvp)}" target="_blank" rel="noopener noreferrer" class="inv-btn inv-btn--solid" data-rsvp-link>Send RSVP on WhatsApp</a>
              ${!isCustomerLink ? `<a href="${orderUrl}" target="_blank" rel="noopener noreferrer" class="inv-btn inv-btn--outline">Order This Template</a>` : ''}
            </div>
          </section>

          <!-- Section 11: Closing, Share & QR Code -->
          <section class="inv-sec">
            ${window.LuxeaArt.divider(template.palette.accent2, dividerStyle)}
            <p class="inv-lead-msg" style="margin-bottom:16px;">${data.closing}</p>
            <span class="inv-eyebrow" style="margin-top:24px;">Share This Invitation</span>
            <div class="inv-qr-wrap">
              ${qrSVG}
              <span class="inv-share-url">${shareUrl}</span>
            </div>
            <div class="inv-btn-row" style="margin-top:18px;">
              <button type="button" class="inv-btn inv-btn--outline" data-action="copy-link">Copy Invitation Link</button>
              <a href="${cfg.buildWhatsAppUrl(`We are delighted to invite you to celebrate with ${data.couple.first} and ${data.couple.second}: ${shareUrl}`)}" target="_blank" rel="noopener noreferrer" class="inv-btn inv-btn--outline">Share via WhatsApp</a>
            </div>
            <p class="inv-footer-brand">Crafted with elegance by <strong>${cfg.brand.name}</strong> Digital Invitations</p>
          </section>
        </div>
      </main>

      <!-- Section 10: Floating User-Controlled Music Dock -->
      <div class="inv-music-dock" role="region" aria-label="Background music player">
        <button type="button" class="inv-music-btn" data-music="play" aria-label="Play or pause music">▶</button>
        <span class="inv-music-label" data-music-label>${window.LuxeaAudio.getLabel(template.soundscape)}</span>
        <button type="button" class="inv-music-btn inv-music-btn--ghost" data-music="mute" aria-label="Mute or unmute music">🔊</button>
      </div>
    `;

    document.body.appendChild(shell);
    document.body.style.overflow = 'hidden';
    activeShell = shell;

    // Start live countdown
    startCountdown(shell, data.dateISO);

    // Music dock sync
    const playBtn = shell.querySelector('[data-music="play"]');
    const muteBtn = shell.querySelector('[data-music="mute"]');
    function syncMusicUI(playing) {
      playBtn.textContent = playing ? '❚❚' : '▶';
    }
    syncMusicUI(window.LuxeaAudio.getState().isPlaying);

    playBtn.addEventListener('click', () => {
      const nowPlaying = window.LuxeaAudio.toggle(template.soundscape, data.musicUrl);
      syncMusicUI(nowPlaying);
    });

    muteBtn.addEventListener('click', () => {
      const muted = window.LuxeaAudio.toggleMute();
      muteBtn.textContent = muted ? '🔇' : '🔊';
    });

    // Multilingual switcher
    shell.querySelectorAll('.inv-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-lang');
        const entry = data.multilingual?.[key];
        if (!entry) return;
        shell.querySelectorAll('.inv-lang-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const gEl = shell.querySelector('[data-i18n-greeting]');
        const mEl = shell.querySelector('[data-i18n-msg]');
        gEl.textContent = entry.greeting;
        mEl.textContent = entry.inviteLine;
        gEl.className = `inv-greeting lang-${key}`;
        mEl.className = `inv-lead-msg lang-${key}`;
      });
    });

    // RSVP choice buttons
    const rsvpLink = shell.querySelector('[data-rsvp-link]');
    shell.querySelectorAll('.inv-rsvp-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        shell.querySelectorAll('.inv-rsvp-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        const msg = decodeURIComponent(chip.getAttribute('data-rsvp-msg'));
        rsvpLink.setAttribute('href', cfg.buildWhatsAppUrl(msg));
      });
    });

    // Copy link feedback
    shell.querySelector('[data-action="copy-link"]').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const onCopied = () => {
        btn.textContent = 'Link Copied ✓';
        setTimeout(() => { btn.textContent = 'Copy Invitation Link'; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(onCopied).catch(() => {});
      } else {
        onCopied();
      }
    });

    // Launch opening ceremony helper
    function triggerOpening() {
      window.LuxeaOpenings.render(shell, template, data, {
        onSoundChange: (playing) => syncMusicUI(playing),
        onOpened: () => {
          shell.scrollTop = 0;
        }
      });
    }

    shell.querySelector('[data-action="replay"]').addEventListener('click', triggerOpening);
    shell.querySelector('[data-action="close"]').addEventListener('click', () => {
      close();
      if (options.onClose) options.onClose();
    });

    // Always start with the interactive opening ceremony unless explicitly skipped
    if (!options.skipOpening) {
      triggerOpening();
    }
  }

  function close() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    window.LuxeaAudio.stop();
    if (activeShell && activeShell.parentNode) {
      activeShell.parentNode.removeChild(activeShell);
    }
    activeShell = null;
    document.body.style.overflow = '';
  }

  return { open, close };
})();
