/* ==========================================================================
   LUXEA — INTERACTIVE OPENING CEREMONY CONTROLLER
   Builds and animates a design-specific interactive opening experience for
   every template before revealing the complete wedding invitation.
   ========================================================================== */

window.LuxeaOpenings = (function () {
  function makeParticles(type) {
    if (!type || type === 'none') return '';
    const count = type === 'stars' ? 28 : 16;
    let html = '';
    for (let i = 0; i < count; i++) {
      const left = (i * 37 + 9) % 98;
      const top = (i * 29 + 7) % 90;
      const sz = type === 'stars' ? 2 + (i % 3) : type === 'gold-dust' ? 3 + (i % 4) : 8 + (i % 6);
      const dur = type === 'stars' ? 2.4 + (i % 4) * 0.8 : 8 + (i % 5) * 1.8;
      const delay = (i % 7) * 0.55;
      const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10);
      html += `<span class="lux-particle lux-particle--${type}" style="left:${left}%;--top:${top}%;--sz:${sz}px;--dur:${dur}s;--delay:${delay}s;--drift:${drift}px;"></span>`;
    }
    return `<div class="lux-opening-particles" aria-hidden="true">${html}</div>`;
  }

  function interiorCard(data) {
    return `
      <p style="font-size:10px;letter-spacing:0.26em;text-transform:uppercase;opacity:0.7;margin:0 0 8px;">${data.greeting}</p>
      <p style="font-family:'Pinyon Script',cursive;font-size:2.1rem;line-height:1.15;margin:0 0 8px;">${data.couple.first} &amp; ${data.couple.second}</p>
      <p style="font-size:11px;letter-spacing:0.12em;opacity:0.75;margin:0;">${data.dateDisplay}</p>
    `;
  }

  function buildCenterpiece(t, data) {
    const p = t.palette;
    const type = t.openingType;

    /* 1. Envelope + Wax Seal */
    if (['velvet-wax-seal', 'emerald-seal', 'satin-envelope'].includes(type)) {
      return `
        <div class="lux-env-box">
          <div class="lux-env-back"></div>
          <div class="lux-env-card">${interiorCard(data)}</div>
          <div class="lux-env-front"></div>
          <div class="lux-env-flap"></div>
          <div class="lux-wax-seal" aria-hidden="true">${data.couple.short}</div>
        </div>
      `;
    }

    /* 2. Double Doors (Palace, Kerala, Temple, Islamic Arch, Qubba, Courtyard, Punjabi, Chapel, Grand Gate) */
    if (['palace-doors', 'jharokha-arch', 'kerala-door', 'temple-doors', 'islamic-arch', 'qubba-dome', 'courtyard-doors', 'punjabi-arch', 'chapel-doors', 'grand-gate'].includes(type)) {
      const rect = ['kerala-door', 'temple-doors', 'grand-gate'].includes(type);
      return `
        <div class="lux-doors-box ${rect ? 'lux-doors-box--rect' : ''}">
          <div class="lux-doors-interior">${interiorCard(data)}</div>
          <div class="lux-door lux-door--left">
            <div class="lux-door-panel"></div>
            <span class="lux-door-knob"></span>
          </div>
          <div class="lux-door lux-door--right">
            <div class="lux-door-panel"></div>
            <span class="lux-door-knob"></span>
          </div>
        </div>
      `;
    }

    /* 3. Curtains (Marigold, Mandap lift, Phulkari, Moonlit Crescent) */
    if (['marigold-curtain', 'mandap-curtain', 'phulkari-curtain', 'moonlit-crescent'].includes(type)) {
      if (type === 'mandap-curtain') {
        return `
          <div class="lux-curtain-box">
            <div class="lux-curtain-inner">${interiorCard(data)}</div>
            <div class="lux-curtain lux-curtain--lift" style="background:linear-gradient(180deg,#641119,#8D1D28);">
              <svg viewBox="0 0 240 160" width="210" aria-hidden="true">
                <path d="M20 20 Q120 96 220 20" fill="none" stroke="${p.accent2}" stroke-width="2"/>
                <text x="120" y="102" text-anchor="middle" fill="${p.openingInk}" font-family="'Pinyon Script',cursive" font-size="38">${data.couple.short}</text>
              </svg>
            </div>
          </div>
        `;
      }
      const leftDecor = type === 'marigold-curtain'
        ? `<svg viewBox="0 0 140 340" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">${[24,56,88,118].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="340" stroke="#B85310" stroke-width="1"/>${Array.from({length:12},(_,i)=>`<circle cx="${x}" cy="${20+i*27}" r="8" fill="${i%2?'#F4A922':'#D8670C'}"/>`).join('')}`).join('')}</svg>`
        : type === 'phulkari-curtain'
        ? `<svg viewBox="0 0 140 340" width="100%" height="100%" aria-hidden="true">${Array.from({length:6},(_,r)=>[35,95].map(x=>`<polygon points="${x},${28+r*52-16} ${x+16},${28+r*52} ${x},${28+r*52+16} ${x-16},${28+r*52}" fill="${r%2?'#D48A28':'#E26A85'}" opacity="0.7" stroke="#FCE4B3" stroke-width="0.8"/>`).join('')).join('')}</svg>`
        : `<svg viewBox="0 0 140 340" width="100%" height="100%" aria-hidden="true"><circle cx="110" cy="80" r="2" fill="#FFF"/><circle cx="52" cy="140" r="1.5" fill="#FFF"/></svg>`;
      return `
        <div class="lux-curtain-box">
          <div class="lux-curtain-inner">${interiorCard(data)}</div>
          <div class="lux-curtain lux-curtain--left">${leftDecor}</div>
          <div class="lux-curtain lux-curtain--right">${leftDecor}</div>
        </div>
      `;
    }

    /* 4. Seven Sacred Steps */
    if (type === 'seven-steps') {
      const vows = ['Nourishment', 'Strength', 'Prosperity', 'Family', 'Grace', 'Health', 'Friendship'];
      return `
        <div class="lux-seven-list" data-seq="steps">
          ${vows.map((label, i) => `<div class="lux-step-bar" style="width:${100 - i * 8}%" title="Step ${i + 1}: ${label}"></div>`).join('')}
        </div>
      `;
    }

    /* 5. Glowing Lanterns */
    if (type === 'lantern-glow') {
      return `
        <div class="lux-lantern-row" data-seq="lanterns">
          ${[0,1,2].map((i) => `
            <svg class="lux-lantern" viewBox="0 0 64 140" width="${i===1?84:62}" aria-hidden="true">
              <line x1="32" y1="0" x2="32" y2="${i===1?22:42}" stroke="${p.accent}" stroke-width="1.4"/>
              <path d="M32 ${i===1?22:42} L48 ${i===1?42:62} L50 ${i===1?86:104} L32 ${i===1?106:124} L14 ${i===1?86:104} L16 ${i===1?42:62} Z" fill="rgba(223,177,100,0.28)" stroke="${p.accent}" stroke-width="1.6"/>
              <circle cx="32" cy="${i===1?66:84}" r="9" fill="#FFF0BE"/>
            </svg>
          `).join('')}
        </div>
      `;
    }

    /* 6. Hardcover Storybook */
    if (type === 'storybook-open') {
      return `
        <div class="lux-book-box">
          <div class="lux-book-page">${interiorCard(data)}</div>
          <div class="lux-book-cover">
            <span style="font-size:9px;letter-spacing:0.28em;text-transform:uppercase;opacity:0.78;margin-bottom:14px;">Volume One</span>
            <p style="font-family:'Pinyon Script',cursive;font-size:2.4rem;margin:0 0 12px;">${data.couple.short}</p>
            <div style="width:46px;height:1px;background:rgba(245,230,203,0.65);margin-bottom:12px;"></div>
            <span style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.1rem;opacity:0.9;">The Love Story</span>
          </div>
        </div>
      `;
    }

    /* 7. Broadsheet Newspaper */
    if (type === 'newspaper-fold') {
      return `
        <div class="lux-paper-box">
          <div style="font-size:8.5px;letter-spacing:0.24em;text-transform:uppercase;opacity:0.65;">Special Wedding Edition</div>
          <div style="font-family:'Playfair Display',serif;font-size:1.45rem;font-weight:700;letter-spacing:0.06em;margin-top:4px;">THE WEDDING TIMES</div>
          <hr/>
          <div style="font-family:'Playfair Display',serif;font-size:1.75rem;font-style:italic;margin:10px 0;">${data.couple.first} &amp; ${data.couple.second}</div>
          <p style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.72;margin:0;">${data.dateDisplay}</p>
        </div>
      `;
    }

    /* 8. Nilavilakku Lamp */
    if (type === 'nilavilakku-lamp') {
      return `
        <div class="lux-symbol-stage lux-symbol-stage--lamp">
          <svg viewBox="0 0 240 280" aria-hidden="true">
            <circle class="lux-flame-halo" cx="120" cy="80" r="36" fill="${p.accent}" opacity="0.22"/>
            <path d="M120 48 C109 68 109 86 120 94 C131 86 131 68 120 48 Z" fill="#FFE6A3"/>
            <path d="M120 62 C115 74 115 84 120 88 C125 84 125 74 120 62 Z" fill="#FFFFFF"/>
            <path d="M90 104 Q120 122 150 104 L140 122 Q120 130 100 122 Z" fill="#C9963A"/>
            <rect x="114" y="122" width="12" height="96" rx="2" fill="#B5822E"/>
            <ellipse cx="120" cy="160" rx="16" ry="5" fill="#DFB25B"/>
            <path d="M74 238 Q120 212 166 238 Z" fill="#B5822E"/>
            <ellipse cx="120" cy="240" rx="54" ry="7" fill="#8C6220"/>
          </svg>
        </div>
      `;
    }

    /* 9. Garden Gates */
    if (type === 'garden-gates') {
      return `
        <div class="lux-doors-box">
          <div class="lux-doors-interior">${interiorCard(data)}</div>
          <div class="lux-door lux-door--left" style="background:rgba(220,229,218,0.9);border-color:#4A6E56;">
            <svg viewBox="0 0 110 260" width="90%" height="90%" aria-hidden="true">
              <path d="M16 250 L16 50 Q55 18 94 50 L94 250" fill="none" stroke="#4A6E56" stroke-width="2"/>
              <line x1="40" y1="36" x2="40" y2="250" stroke="#4A6E56" stroke-width="1.2"/>
              <line x1="68" y1="36" x2="68" y2="250" stroke="#4A6E56" stroke-width="1.2"/>
            </svg>
          </div>
          <div class="lux-door lux-door--right" style="background:rgba(220,229,218,0.9);border-color:#4A6E56;">
            <svg viewBox="0 0 110 260" width="90%" height="90%" aria-hidden="true">
              <path d="M16 250 L16 50 Q55 18 94 50 L94 250" fill="none" stroke="#4A6E56" stroke-width="2"/>
              <line x1="40" y1="36" x2="40" y2="250" stroke="#4A6E56" stroke-width="1.2"/>
              <line x1="68" y1="36" x2="68" y2="250" stroke="#4A6E56" stroke-width="1.2"/>
            </svg>
          </div>
        </div>
      `;
    }

    /* 10. Bloom / Radial / Kolam / Alpona / Peacock Fan / Stained Glass / Celestial */
    let stageClass = 'lux-symbol-stage--bloom';
    let innerSvg = '';

    if (type === 'peacock-fan') {
      stageClass = 'lux-symbol-stage--fan';
      innerSvg = `<svg viewBox="0 0 280 260" aria-hidden="true"><g transform="translate(140 210)">
        ${[-78,-62,-46,-30,-14,0,14,30,46,62,78].map(a=>`<g transform="rotate(${a})"><line x1="0" y1="0" x2="0" y2="-165" stroke="${p.accent2}" stroke-width="1"/><ellipse cx="0" cy="-152" rx="14" ry="22" fill="#157A82" opacity="0.72" stroke="${p.accent2}" stroke-width="0.7"/><ellipse cx="0" cy="-154" rx="7" ry="10" fill="${p.accent2}"/><circle cx="0" cy="-156" r="3.5" fill="#0B2E42"/></g>`).join('')}
        <circle r="28" fill="${p.accent2}"/><text y="6" text-anchor="middle" fill="${p.openingBg}" font-family="'Cinzel',serif" font-size="13" font-weight="600">${data.couple.short}</text>
      </g></svg>`;
    } else if (type === 'kolam-draw' || type === 'alpona-unfold') {
      innerSvg = `<svg class="lux-kolam-draw" viewBox="0 0 260 260" aria-hidden="true"><g transform="translate(130 130)" fill="none" stroke="${p.openingInk}" stroke-width="1.5">
        <circle r="92" opacity="0.45"/><circle r="60" opacity="0.75"/><circle r="26" opacity="0.9"/>
        ${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -26 C-26 -50 -26 -84 0 -100 C26 -84 26 -50 0 -26 Z" transform="rotate(${a})"/>`).join('')}
      </g></svg>`;
    } else if (type === 'stained-glass') {
      innerSvg = `<svg viewBox="0 0 240 240" aria-hidden="true"><g transform="translate(120 120)">
        <circle r="96" fill="none" stroke="${p.accent2}" stroke-width="2.4"/>
        ${[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>`<path d="M0 0 L-20 -90 A92 92 0 0 1 20 -90 Z" fill="${['#365180','#B8914A','#7A3B4B','#3E6B64'][i%4]}" opacity="0.78" stroke="${p.accent2}" stroke-width="1" transform="rotate(${a})"/>`).join('')}
        <circle r="28" fill="${p.accent2}"/><circle r="13" fill="#FFF7E6"/>
      </g></svg>`;
    } else if (type === 'celestial-sky') {
      innerSvg = `<svg viewBox="0 0 260 240" aria-hidden="true">
        <circle cx="130" cy="120" r="88" fill="none" stroke="${p.accent}" stroke-width="0.9" stroke-dasharray="3 6" opacity="0.7"/>
        <polyline points="56,136 106,90 144,116 196,72 222,108" fill="none" stroke="${p.accent}" stroke-width="1.2"/>
        ${[[56,136],[106,90],[144,116],[196,72],[222,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#FFF2C6"/>`).join('')}
        <path d="M130 74 L138 110 L174 118 L138 126 L130 162 L122 126 L86 118 L122 110 Z" fill="${p.accent}" opacity="0.9"/>
      </svg>`;
    } else if (type === 'floral-arch') {
      innerSvg = `<svg viewBox="0 0 260 260" aria-hidden="true">
        <path d="M52 226 L52 124 Q52 44 130 44 Q208 44 208 124 L208 226" fill="none" stroke="${p.accent2}" stroke-width="2"/>
        ${[[54,104],[72,70],[102,48],[130,42],[158,48],[188,70],[206,104]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?9:13}" fill="${p.accent}" opacity="0.6"/><circle cx="${x+5}" cy="${y+7}" r="5" fill="${p.accent2}" opacity="0.55"/>`).join('')}
        <text x="130" y="156" text-anchor="middle" fill="${p.openingInk}" font-family="'Pinyon Script',cursive" font-size="44">${data.couple.short}</text>
      </svg>`;
    } else {
      // Sacred Lotus
      innerSvg = `<svg viewBox="0 0 260 240" aria-hidden="true"><g transform="translate(130 142)">
        ${[-66,-44,-22,0,22,44,66].map((a,i)=>`<path d="M0 10 C-22 -24 -22 -76 0 -104 C22 -76 22 -24 0 10 Z" fill="${i===3?p.accent:'#DE858E'}" opacity="${i===3?'0.92':'0.48'}" transform="rotate(${a})"/>`).join('')}
        <circle cx="0" cy="-16" r="13" fill="#F8E2AF"/>
      </g></svg>`;
    }

    return `<div class="lux-symbol-stage ${stageClass}">${innerSvg}</div>`;
  }

  function render(container, template, inviteData, callbacks) {
    const p = template.palette;
    const overlay = document.createElement('div');
    overlay.className = 'lux-opening';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', `${template.name} invitation opening`);
    overlay.style.setProperty('--open-bg', p.openingBg);
    overlay.style.setProperty('--open-ink', p.openingInk);
    overlay.style.setProperty('--open-accent', p.accent2 || p.accent);
    overlay.style.setProperty('--open-door', p.isDark ? p.surface : p.accent);
    overlay.style.setProperty('--open-flap', p.isDark ? p.surfaceAlt : p.accent);

    overlay.innerHTML = `
      ${makeParticles(template.particleType)}
      <div class="lux-opening-glow" aria-hidden="true"></div>

      <div class="lux-opening-topbar">
        <button type="button" class="lux-open-ctrl" data-action="sound" aria-label="Toggle music">
          <span data-sound-icon>♪</span> <span data-sound-label>Sound Off</span>
        </button>
        <button type="button" class="lux-open-ctrl" data-action="skip">Skip Intro →</button>
      </div>

      <div class="lux-open-stage" data-action="open" tabindex="0" role="button" aria-label="${template.openingHint}">
        <span class="lux-open-eyebrow">${inviteData.greeting || template.traditionLabel}</span>
        <h2 class="lux-open-names">${inviteData.couple.first} &amp; ${inviteData.couple.second}</h2>
        ${buildCenterpiece(template, inviteData)}
        <div class="lux-open-cta">
          <span class="lux-tap-pill">✦ Tap to Open</span>
          <span class="lux-tap-sub">${template.openingHint}</span>
        </div>
      </div>
    `;

    container.appendChild(overlay);

    let opened = false;
    let musicStarted = false;

    const soundBtn = overlay.querySelector('[data-action="sound"]');
    const soundLabel = overlay.querySelector('[data-sound-label]');

    function updateSoundUI(playing) {
      soundLabel.textContent = playing ? 'Sound On' : 'Sound Off';
    }

    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nowPlaying = window.LuxeaAudio.toggle(template.soundscape, inviteData.musicUrl);
      musicStarted = nowPlaying;
      updateSoundUI(nowPlaying);
      if (callbacks?.onSoundChange) callbacks.onSoundChange(nowPlaying);
    });

    function finishOpen(instant) {
      if (opened) return;
      opened = true;

      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delayBase = instant || reduced ? 120 : 1250;

      // Special sequential lights for Seven Steps & Lanterns
      const seqEl = overlay.querySelector('[data-seq]');
      if (seqEl && !instant && !reduced) {
        const items = Array.from(seqEl.children);
        items.forEach((el, idx) => {
          setTimeout(() => el.classList.add('is-lit'), idx * 145);
        });
      }

      overlay.classList.add('is-opening');

      setTimeout(() => {
        overlay.classList.add('is-dismissed');
        if (callbacks?.onOpened) callbacks.onOpened({ musicStarted });
        setTimeout(() => {
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 900);
      }, seqEl && !instant && !reduced ? 1450 : delayBase);
    }

    overlay.querySelector('[data-action="skip"]').addEventListener('click', (e) => {
      e.stopPropagation();
      finishOpen(true);
    });

    const stage = overlay.querySelector('[data-action="open"]');
    stage.addEventListener('click', () => finishOpen(false));
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishOpen(false);
      }
    });

    return {
      dismiss: () => finishOpen(true)
    };
  }

  return { render };
})();
