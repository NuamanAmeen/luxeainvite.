/* ==========================================================================
   LUXEA — BESPOKE INLINE SVG ARTWORK LIBRARY
   Renders crisp, lightweight, culturally respectful artwork for all 30
   template thumbnails, opening screens, dividers, and gallery plates.
   Zero external image dependencies required — instant load on mobile.
   ========================================================================== */

window.LuxeaArt = (function () {
  /* Reusable fine-line ornament divider */
  function divider(color, style) {
    const c = color || 'currentColor';
    if (style === 'geometric') {
      return `<svg class="lux-divider" viewBox="0 0 240 24" aria-hidden="true">
        <line x1="8" y1="12" x2="96" y2="12" stroke="${c}" stroke-width="0.9" opacity="0.6"/>
        <path d="M120 3 L129 12 L120 21 L111 12 Z" fill="none" stroke="${c}" stroke-width="1"/>
        <path d="M120 7 L125 12 L120 17 L115 12 Z" fill="${c}" opacity="0.7"/>
        <circle cx="102" cy="12" r="1.6" fill="${c}" opacity="0.65"/>
        <circle cx="138" cy="12" r="1.6" fill="${c}" opacity="0.65"/>
        <line x1="144" y1="12" x2="232" y2="12" stroke="${c}" stroke-width="0.9" opacity="0.6"/>
      </svg>`;
    }
    if (style === 'minimal') {
      return `<svg class="lux-divider" viewBox="0 0 200 18" aria-hidden="true">
        <line x1="20" y1="9" x2="88" y2="9" stroke="${c}" stroke-width="0.8" opacity="0.5"/>
        <circle cx="100" cy="9" r="2.2" fill="${c}" opacity="0.8"/>
        <line x1="112" y1="9" x2="180" y2="9" stroke="${c}" stroke-width="0.8" opacity="0.5"/>
      </svg>`;
    }
    return `<svg class="lux-divider" viewBox="0 0 240 26" aria-hidden="true">
      <line x1="8" y1="13" x2="94" y2="13" stroke="${c}" stroke-width="0.8" opacity="0.55"/>
      <path d="M120 4 C124 9, 128 11, 134 13 C128 15, 124 17, 120 22 C116 17, 112 15, 106 13 C112 11, 116 9, 120 4 Z" fill="none" stroke="${c}" stroke-width="1"/>
      <circle cx="120" cy="13" r="2" fill="${c}" opacity="0.8"/>
      <path d="M98 13 Q103 8 106 13 Q103 18 98 13 Z" fill="${c}" opacity="0.35"/>
      <path d="M142 13 Q137 8 134 13 Q137 18 142 13 Z" fill="${c}" opacity="0.35"/>
      <line x1="146" y1="13" x2="232" y2="13" stroke="${c}" stroke-width="0.8" opacity="0.55"/>
    </svg>`;
  }

  /* Fine geometric corner ornament */
  function corner(color) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M4 60 L4 18 Q4 4 18 4 L60 4" fill="none" stroke="${color}" stroke-width="1.1" opacity="0.7"/>
      <path d="M12 50 L12 22 Q12 12 22 12 L50 12" fill="none" stroke="${color}" stroke-width="0.6" opacity="0.5"/>
      <circle cx="16" cy="16" r="2.2" fill="${color}" opacity="0.75"/>
      <path d="M4 28 Q10 24 14 28" fill="none" stroke="${color}" stroke-width="0.7" opacity="0.55"/>
      <path d="M28 4 Q24 10 28 14" fill="none" stroke="${color}" stroke-width="0.7" opacity="0.55"/>
    </svg>`;
  }

  /* Reusable botanical spray */
  function floralSpray(accent, leaf) {
    return `<svg viewBox="0 0 180 70" class="lux-floral-spray" aria-hidden="true">
      <path d="M15 48 Q55 34 90 36 Q125 34 165 48" fill="none" stroke="${leaf}" stroke-width="1.2" opacity="0.65"/>
      <ellipse cx="48" cy="36" rx="11" ry="4.5" transform="rotate(-18 48 36)" fill="${leaf}" opacity="0.45"/>
      <ellipse cx="132" cy="36" rx="11" ry="4.5" transform="rotate(18 132 36)" fill="${leaf}" opacity="0.45"/>
      <ellipse cx="68" cy="40" rx="8" ry="3.5" transform="rotate(22 68 40)" fill="${leaf}" opacity="0.38"/>
      <ellipse cx="112" cy="40" rx="8" ry="3.5" transform="rotate(-22 112 40)" fill="${leaf}" opacity="0.38"/>
      <circle cx="90" cy="28" r="7" fill="${accent}" opacity="0.8"/>
      <circle cx="77" cy="33" r="4.5" fill="${accent}" opacity="0.55"/>
      <circle cx="103" cy="33" r="4.5" fill="${accent}" opacity="0.55"/>
      <circle cx="90" cy="28" r="2.2" fill="#FFF8EC"/>
      <circle cx="34" cy="43" r="2.5" fill="${accent}" opacity="0.45"/>
      <circle cx="146" cy="43" r="2.5" fill="${accent}" opacity="0.45"/>
    </svg>`;
  }

  /* Escape text safely for inline SVG/XML */
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* Bespoke thumbnail scene for each template — truly distinct silhouettes */
  function thumbnailSVG(t) {
    const p = t.palette;
    const type = t.openingType;
    const c1 = p.accent;
    const c2 = p.accent2;
    const bg = p.openingBg;
    const ink = p.openingInk;
    const shortSafe = esc(t.couple.short);

    const frame = `<rect x="10" y="10" width="260" height="340" rx="6" fill="none" stroke="${c2}" stroke-width="1" opacity="0.48"/>`;
    const baseHeader = (eyebrow, title) => `
      <text x="140" y="294" text-anchor="middle" fill="${ink}" font-family="'Plus Jakarta Sans',sans-serif" font-size="7.5" letter-spacing="2.8" opacity="0.72">${eyebrow}</text>
      <text x="140" y="320" text-anchor="middle" fill="${ink}" font-family="'Cormorant Garamond',serif" font-size="22" font-style="italic">${title}</text>
    `;

    let scene = '';
    switch (type) {
      case 'palace-doors':
      case 'jharokha-arch':
        scene = `
          <defs><linearGradient id="g-${t.number}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#22070B"/></linearGradient></defs>
          <rect width="280" height="360" fill="url(#g-${t.number})"/>${frame}
          <path d="M55 268 L55 128 Q55 68 140 46 Q225 68 225 128 L225 268 Z" fill="none" stroke="${c2}" stroke-width="2.2"/>
          <path d="M68 262 L68 134 Q68 82 140 62 Q212 82 212 134 L212 262" fill="${c1}" opacity="0.42" stroke="${c2}" stroke-width="1"/>
          <line x1="140" y1="62" x2="140" y2="262" stroke="${c2}" stroke-width="1.4"/>
          <rect x="82" y="138" width="44" height="60" rx="4" fill="none" stroke="${c2}" stroke-width="0.9" opacity="0.8"/>
          <rect x="154" y="138" width="44" height="60" rx="4" fill="none" stroke="${c2}" stroke-width="0.9" opacity="0.8"/>
          <circle cx="128" cy="184" r="4.5" fill="${c2}"/><circle cx="152" cy="184" r="4.5" fill="${c2}"/>
          <circle cx="140" cy="40" r="4" fill="${c2}"/>
          ${baseHeader(type === 'jharokha-arch' ? 'RAJASTHANI VIVAH' : 'ROYAL PALACE', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'lotus-bloom':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <circle cx="140" cy="160" r="88" fill="${c2}" opacity="0.09"/>
          <g transform="translate(140 172)">
            ${[-65,-42,-20,0,20,42,65].map((a,i)=>`<path d="M0 10 C-18 -20 -18 -64 0 -86 C18 -64 18 -20 0 10 Z" fill="${i===3?c1:'#D97C86'}" opacity="${i===3?'0.88':'0.42'}" transform="rotate(${a})"/>`).join('')}
            <path d="M-58 22 Q0 5 58 22 Q28 42 0 36 Q-28 42 -58 22 Z" fill="#C9A257" opacity="0.5"/>
            <circle cx="0" cy="-12" r="10" fill="#F6DFAC"/>
          </g>
          ${baseHeader('SACRED LOTUS', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'seven-steps':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          ${[0,1,2,3,4,5,6].map((i)=>{
            const y = 242 - i * 26;
            const w = 160 - i * 16;
            const x = 140 - w/2;
            return `<rect x="${x}" y="${y}" width="${w}" height="12" rx="6" fill="${c1}" opacity="${0.22 + i*0.11}"/>
                    <circle cx="140" cy="${y - 4}" r="3.2" fill="#FFE8B0" opacity="${0.4 + i*0.09}"/>`;
          }).join('')}
          <circle cx="140" cy="70" r="24" fill="${c1}" opacity="0.22"/>
          <circle cx="140" cy="70" r="8" fill="#FFF0C4"/>
          ${baseHeader('SAPTAPADI VOWS', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'marigold-curtain':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          ${[36,68,100,132,148,180,212,244].map((x, idx)=>{
            const len = idx === 3 || idx === 4 ? 140 : 195 + (idx%2)*28;
            let beads = '';
            for (let y = 24; y < len; y += 18) {
              beads += `<circle cx="${x}" cy="${y}" r="${idx%2===0?6.5:5.5}" fill="${y%36===0?'#D96B0F':'#EFA21D'}"/>`;
            }
            beads += `<path d="M${x} ${len} L${x-5} ${len+14} L${x+5} ${len+14} Z" fill="${c2}" opacity="0.8"/>`;
            return `<line x1="${x}" y1="18" x2="${x}" y2="${len}" stroke="#B85310" stroke-width="1" opacity="0.5"/>${beads}`;
          }).join('')}
          <circle cx="140" cy="212" r="44" fill="#FFF9EC" opacity="0.92" stroke="#D96B0F" stroke-width="1"/>
          <text x="140" y="218" text-anchor="middle" fill="${ink}" font-family="'Pinyon Script',cursive" font-size="22">${shortSafe}</text>
          ${baseHeader('FESTIVE HALDI & VIVAH', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'peacock-fan':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <g transform="translate(140 238)">
            ${[-78,-62,-46,-30,-14,0,14,30,46,62,78].map((a)=>`
              <g transform="rotate(${a})">
                <line x1="0" y1="0" x2="0" y2="-160" stroke="${c2}" stroke-width="0.9" opacity="0.7"/>
                <ellipse cx="0" cy="-148" rx="14" ry="22" fill="#157A82" opacity="0.55" stroke="${c2}" stroke-width="0.7"/>
                <ellipse cx="0" cy="-150" rx="7" ry="10" fill="${c2}" opacity="0.85"/>
                <circle cx="0" cy="-152" r="3.8" fill="#0B2E42"/>
              </g>
            `).join('')}
            <circle cx="0" cy="0" r="24" fill="${c2}" opacity="0.92"/>
            <text x="0" y="6" text-anchor="middle" fill="${bg}" font-family="'Cinzel',serif" font-size="11" font-weight="600">${shortSafe}</text>
          </g>
          ${baseHeader('PEACOCK PALACE', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'mandap-curtain':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <path d="M18 18 L140 18 L112 180 L18 250 Z" fill="#8C1824" opacity="0.85"/>
          <path d="M262 18 L140 18 L168 180 L262 250 Z" fill="#8C1824" opacity="0.85"/>
          <path d="M18 18 Q79 80 140 18 Q201 80 262 18" fill="none" stroke="${c2}" stroke-width="2.6"/>
          <path d="M90 250 L90 140 Q90 95 140 82 Q190 95 190 140 L190 250" fill="none" stroke="${c2}" stroke-width="1.6"/>
          <line x1="112" y1="88" x2="112" y2="128" stroke="${c2}" stroke-width="1"/>
          <line x1="168" y1="88" x2="168" y2="128" stroke="${c2}" stroke-width="1"/>
          <path d="M107 128 Q112 142 117 128 Z" fill="${c2}"/>
          <path d="M163 128 Q168 142 173 128 Z" fill="${c2}"/>
          ${baseHeader('CRIMSON MANDAP', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'kerala-door':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <rect x="66" y="54" width="148" height="206" rx="4" fill="#3B2314" stroke="${c2}" stroke-width="2"/>
          <line x1="140" y1="54" x2="140" y2="260" stroke="${c2}" stroke-width="1.5"/>
          ${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${80+c*70}" y="${74+r*56}" width="50" height="38" rx="2" fill="none" stroke="${c2}" stroke-width="0.9" opacity="0.72"/><circle cx="${105+c*70}" cy="${93+r*56}" r="5" fill="${c2}" opacity="0.65"/>`).join('')).join('')}
          <path d="M62 48 Q140 68 218 48" fill="none" stroke="#F8F3E6" stroke-width="4" stroke-dasharray="2 6"/>
          ${baseHeader('KASAVU GRACE', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'nilavilakku-lamp':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <radialGradient id="lamp-${t.number}" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stop-color="#F7D98A" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#23170D" stop-opacity="0"/>
          </radialGradient>
          <rect width="280" height="360" fill="url(#lamp-${t.number})"/>
          <path d="M140 82 C131 100 131 114 140 120 C149 114 149 100 140 82 Z" fill="#FFE6A3"/>
          <path d="M140 94 C136 104 136 112 140 116 C144 112 144 104 140 94 Z" fill="#FFFFFF" opacity="0.85"/>
          <path d="M114 128 Q140 142 166 128 L156 144 Q140 150 124 144 Z" fill="#C9963A"/>
          <rect x="135" y="144" width="10" height="84" rx="2" fill="#B5822E"/>
          <ellipse cx="140" cy="176" rx="12" ry="4" fill="#D9AB52"/>
          <path d="M102 246 Q140 222 178 246 Z" fill="#B5822E"/>
          <ellipse cx="140" cy="248" rx="44" ry="6" fill="#8C6220"/>
          ${baseHeader('NILAVILAKKU', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'kolam-draw':
      case 'alpona-unfold':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <g transform="translate(140 158)" fill="none" stroke="${ink}" stroke-width="1.2">
            <circle r="76" opacity="0.3" stroke-dasharray="3 4"/>
            <circle r="54" opacity="0.65"/>
            <circle r="24" opacity="0.85"/>
            ${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -24 C-22 -44 -22 -72 0 -86 C22 -72 22 -44 0 -24 Z" transform="rotate(${a})" opacity="0.72"/>`).join('')}
            ${[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(a=>`<circle cx="0" cy="-64" r="3" fill="${type==='alpona-unfold'?c1:ink}" stroke="none" transform="rotate(${a})" opacity="0.85"/>`).join('')}
          </g>
          ${baseHeader(type==='alpona-unfold'?'SHUBHO BIBAHO':'KOLAM KALYANAM', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'temple-doors':
      case 'grand-gate':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <path d="M46 262 L46 112 L140 50 L234 112 L234 262 Z" fill="none" stroke="${c2}" stroke-width="2.2"/>
          <path d="M62 262 L62 120 L140 68 L218 120 L218 262" fill="${c1}" opacity="0.22" stroke="${c2}" stroke-width="1"/>
          <line x1="140" y1="68" x2="140" y2="262" stroke="${c2}" stroke-width="1.6"/>
          ${[110,148,186,224].map(y=>`<circle cx="104" cy="${y}" r="4.5" fill="${c2}" opacity="0.78"/><circle cx="176" cy="${y}" r="4.5" fill="${c2}" opacity="0.78"/>`).join('')}
          <path d="M126 52 L140 34 L154 52 Z" fill="${c2}" opacity="0.85"/>
          ${baseHeader(type==='grand-gate'?'MULTI-EVENT SUITE':'TEMPLE HERITAGE', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'islamic-arch':
      case 'qubba-dome':
      case 'courtyard-doors':
      case 'punjabi-arch':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <path d="M52 264 L52 150 C52 96 104 72 140 44 C176 72 228 96 228 150 L228 264 Z" fill="none" stroke="${c2}" stroke-width="1.9"/>
          <path d="M66 258 L66 154 C66 108 110 86 140 62 C170 86 214 108 214 154 L214 258" fill="${c1}" opacity="0.26" stroke="${c2}" stroke-width="0.9"/>
          <g transform="translate(140 162)" fill="none" stroke="${c2}" stroke-width="1" opacity="0.85">
            <rect x="-24" y="-24" width="48" height="48"/>
            <rect x="-24" y="-24" width="48" height="48" transform="rotate(45)"/>
            <circle r="10" fill="${c2}" opacity="0.35"/>
          </g>
          ${type==='qubba-dome'?`<path d="M98 62 Q140 24 182 62" fill="none" stroke="${c2}" stroke-width="1.2" opacity="0.7"/>`:''}
          ${type==='courtyard-doors'?`<line x1="140" y1="62" x2="140" y2="258" stroke="${c2}" stroke-width="1" opacity="0.65"/>`:''}
          <circle cx="140" cy="36" r="3.5" fill="${c2}"/>
          ${baseHeader(type==='punjabi-arch'?'SHAHI ANAND KARAJ':'NIKAH & CELEBRATION', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'moonlit-crescent':
      case 'celestial-sky':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          ${[[48,58],[82,92],[226,64],[202,118],[64,174],[234,192],[112,68],[174,50],[46,232],[214,244]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3===0?2.2:1.2}" fill="${ink}" opacity="${0.45+(i%3)*0.2}"/>`).join('')}
          ${type==='moonlit-crescent'
            ? `<path d="M156 88 A54 54 0 1 0 156 196 A42 42 0 1 1 156 88 Z" fill="${c1}" opacity="0.92"/>`
            : `<g stroke="${c1}" stroke-width="0.7" opacity="0.65"><polyline points="72,148 118,112 152,134 196,92 222,126" fill="none"/><circle cx="140" cy="146" r="46" fill="none" stroke-dasharray="2 5"/><path d="M140 112 L145 138 L171 143 L145 148 L140 174 L135 148 L109 143 L135 138 Z" fill="${c1}" opacity="0.9"/></g>`}
          <path d="M72 260 L72 180 Q140 130 208 180 L208 260" fill="none" stroke="${c1}" stroke-width="0.8" opacity="0.35"/>
          ${baseHeader(type==='moonlit-crescent'?'MOONLIT NIKAH':'CELESTIAL EDITION', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'emerald-seal':
      case 'satin-envelope':
      case 'velvet-wax-seal':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <rect x="44" y="96" width="192" height="132" rx="4" fill="${type==='satin-envelope'?'#E8DCD4':c1}" opacity="${type==='satin-envelope'?'1':'0.68'}" stroke="${c2}" stroke-width="1"/>
          <path d="M44 96 L140 168 L236 96" fill="none" stroke="${c2}" stroke-width="1.4"/>
          <path d="M44 228 L108 164 M236 228 L172 164" stroke="${c2}" stroke-width="0.8" opacity="0.5"/>
          <circle cx="140" cy="168" r="22" fill="${c2}" stroke="#FFF5DF" stroke-width="0.8"/>
          <circle cx="140" cy="168" r="17" fill="none" stroke="${bg}" stroke-width="0.8" opacity="0.5"/>
          <text x="140" y="173" text-anchor="middle" fill="${type==='satin-envelope'?'#3B2F2B':bg}" font-family="'Cormorant Garamond',serif" font-size="13" font-weight="600">${shortSafe}</text>
          ${baseHeader(type==='satin-envelope'?'PEARL & PETALS':'SEALED INVITATION', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'floral-arch':
      case 'garden-gates':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <path d="M62 258 L62 142 Q62 66 140 66 Q218 66 218 142 L218 258" fill="none" stroke="${c2}" stroke-width="1.5"/>
          ${[[66,118],[82,86],[112,68],[140,64],[168,68],[198,86],[214,118]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2===0?10:7}" fill="${c1}" opacity="${0.38+(i%3)*0.16}"/><circle cx="${x+6}" cy="${y+8}" r="4.5" fill="${c2}" opacity="0.45"/>`).join('')}
          ${type==='garden-gates'?`<line x1="140" y1="90" x2="140" y2="258" stroke="${c1}" stroke-width="1.2" opacity="0.65"/><path d="M90 258 L90 120 Q115 100 140 120 M190 258 L190 120 Q165 100 140 120" fill="none" stroke="${c1}" stroke-width="1" opacity="0.6"/>`:''}
          <text x="140" y="176" text-anchor="middle" fill="${ink}" font-family="'Pinyon Script',cursive" font-size="30">${shortSafe}</text>
          ${baseHeader(type==='garden-gates'?'GARDEN OF GRACE':'NOOR GARDEN', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'lantern-glow':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          ${[[68,128,0.8],[140,94,1.15],[212,138,0.86]].map(([x,y,s])=>`
            <g transform="translate(${x} ${y}) scale(${s})">
              <line x1="0" y1="-90" x2="0" y2="-26" stroke="${c1}" stroke-width="1"/>
              <circle cx="0" cy="4" r="32" fill="${c1}" opacity="0.16"/>
              <path d="M0 -28 L12 -16 L15 12 L0 26 L-15 12 L-12 -16 Z" fill="${c1}" opacity="0.32" stroke="${c1}" stroke-width="1.3"/>
              <circle cx="0" cy="2" r="5.5" fill="#FFF1C2"/>
              <path d="M0 26 L0 36" stroke="${c1}" stroke-width="1.2"/>
            </g>
          `).join('')}
          ${baseHeader('MEHFIL-E-ISHQ', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'phulkari-curtain':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <g transform="translate(0 18)">
            ${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>{
              const cx = 36 + c*52 + (r%2)*26;
              const cy = 48 + r*46;
              return `<polygon points="${cx},${cy-16} ${cx+16},${cy} ${cx},${cy+16} ${cx-16},${cy}" fill="${(r+c)%2===0?'#D48A28':'#E26A85'}" opacity="0.48" stroke="#FCE4B3" stroke-width="0.7"/>
                      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#FCE4B3" opacity="0.82"/>`;
            }).join('')).join('')}
          </g>
          <rect x="64" y="132" width="152" height="92" rx="46" fill="${bg}" stroke="${c2}" stroke-width="1.4"/>
          <text x="140" y="185" text-anchor="middle" fill="${ink}" font-family="'Pinyon Script',cursive" font-size="28">${shortSafe}</text>
          ${baseHeader('PHULKARI ANAND KARAJ', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'chapel-doors':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <path d="M64 260 L64 134 C64 78 106 50 140 50 C174 50 216 78 216 134 L216 260 Z" fill="#FFFFFF" stroke="${c1}" stroke-width="1.6"/>
          <line x1="140" y1="50" x2="140" y2="260" stroke="${c1}" stroke-width="1.3"/>
          <rect x="82" y="132" width="44" height="98" rx="22" fill="none" stroke="${c1}" stroke-width="0.9" opacity="0.6"/>
          <rect x="154" y="132" width="44" height="98" rx="22" fill="none" stroke="${c1}" stroke-width="0.9" opacity="0.6"/>
          <circle cx="140" cy="96" r="14" fill="none" stroke="${c1}" stroke-width="1"/>
          <circle cx="129" cy="186" r="2.8" fill="${c1}"/><circle cx="151" cy="186" r="2.8" fill="${c1}"/>
          ${baseHeader('CHAPEL OF LOVE', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'stained-glass':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <g transform="translate(140 156)">
            <circle r="76" fill="none" stroke="${c2}" stroke-width="2"/>
            ${[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>`<path d="M0 0 L-16 -70 A72 72 0 0 1 16 -70 Z" fill="${['#365180','#B8914A','#7A3B4B','#3E6B64'][i%4]}" opacity="0.68" transform="rotate(${a})" stroke="${c2}" stroke-width="0.8"/>`).join('')}
            <circle r="22" fill="${c2}" opacity="0.85"/>
            <circle r="10" fill="#FFF7E6"/>
          </g>
          ${baseHeader('SACRED VOWS', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'storybook-open':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>${frame}
          <rect x="66" y="64" width="152" height="196" rx="4" fill="#FFFFFF" stroke="${c1}" stroke-width="1.3"/>
          <rect x="66" y="64" width="18" height="196" fill="${c1}" opacity="0.22"/>
          <line x1="84" y1="64" x2="84" y2="260" stroke="${c1}" stroke-width="0.9"/>
          <rect x="100" y="88" width="100" height="148" fill="none" stroke="${c2}" stroke-width="0.8"/>
          <text x="150" y="138" text-anchor="middle" fill="${c1}" font-family="'Plus Jakarta Sans',sans-serif" font-size="6.5" letter-spacing="2.2">CHAPTER ONE</text>
          <text x="150" y="170" text-anchor="middle" fill="${ink}" font-family="'Pinyon Script',cursive" font-size="25">${shortSafe}</text>
          <line x1="126" y1="192" x2="174" y2="192" stroke="${c2}" stroke-width="0.8"/>
          ${baseHeader('OUR LOVE STORY', `${t.couple.first} &amp; ${t.couple.second}`)}
        `;
        break;

      case 'newspaper-fold':
        scene = `
          <rect width="280" height="360" fill="${bg}"/>
          <rect x="34" y="42" width="212" height="236" fill="#FCFBF7" stroke="${ink}" stroke-width="1.2"/>
          <text x="140" y="68" text-anchor="middle" fill="${ink}" font-family="'Playfair Display',serif" font-size="14" font-weight="700" letter-spacing="1.2">THE WEDDING TIMES</text>
          <line x1="46" y1="76" x2="234" y2="76" stroke="${ink}" stroke-width="1.6"/>
          <line x1="46" y1="80" x2="234" y2="80" stroke="${ink}" stroke-width="0.6"/>
          <text x="140" y="106" text-anchor="middle" fill="${ink}" font-family="'Playfair Display',serif" font-size="22" font-style="italic">${t.couple.first} &amp; ${t.couple.second}</text>
          <rect x="52" y="120" width="176" height="82" fill="#EAE4D8" stroke="${ink}" stroke-width="0.6"/>
          <text x="140" y="166" text-anchor="middle" fill="${c2}" font-family="'Pinyon Script',cursive" font-size="26">${shortSafe}</text>
          ${[0,1,2].map(i=>`<line x1="${52+i*62}" y1="216" x2="${104+i*62}" y2="216" stroke="${ink}" stroke-width="1" opacity="0.5"/><line x1="${52+i*62}" y1="228" x2="${104+i*62}" y2="228" stroke="${ink}" stroke-width="0.7" opacity="0.38"/><line x1="${52+i*62}" y1="240" x2="${94+i*62}" y2="240" stroke="${ink}" stroke-width="0.7" opacity="0.38"/>`).join('')}
          <text x="140" y="308" text-anchor="middle" fill="${ink}" font-family="'Plus Jakarta Sans',sans-serif" font-size="7.5" letter-spacing="2.4" opacity="0.7">EDITORIAL EDITION</text>
        `;
        break;

      default:
        scene = `<rect width="280" height="360" fill="${bg}"/>${frame}${baseHeader('LUXEA EDITION', `${t.couple.first} &amp; ${t.couple.second}`)}`;
    }

    return `<svg viewBox="0 0 280 360" xmlns="http://www.w3.org/2000/svg" class="tpl-thumb-svg" role="img" aria-label="${t.name} wedding invitation preview">${scene}</svg>`;
  }

  /* Bespoke art plate for couple gallery / portrait slot when no customer photo URL is attached */
  function galleryPlate(t, label, index) {
    const p = t.palette;
    const motifs = [
      `<path d="M90 260 L90 130 Q90 68 160 68 Q230 68 230 130 L230 260" fill="none" stroke="${p.accent2}" stroke-width="1.3" opacity="0.65"/>
       <text x="160" y="168" text-anchor="middle" fill="${p.accent}" font-family="'Pinyon Script',cursive" font-size="48">${esc(t.couple.short)}</text>
       <text x="160" y="200" text-anchor="middle" fill="${p.muted}" font-family="'Plus Jakarta Sans',sans-serif" font-size="8.5" letter-spacing="3">${esc(t.dateDisplay.toUpperCase())}</text>`,
      `<circle cx="160" cy="150" r="78" fill="none" stroke="${p.accent2}" stroke-width="1" stroke-dasharray="3 5" opacity="0.7"/>
       <circle cx="160" cy="150" r="56" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="0.9"/>
       <text x="160" y="144" text-anchor="middle" fill="${p.muted}" font-family="'Plus Jakarta Sans',sans-serif" font-size="7.5" letter-spacing="2.8">SAVE THE DATE</text>
       <text x="160" y="170" text-anchor="middle" fill="${p.ink}" font-family="'Cormorant Garamond',serif" font-size="22" font-style="italic">${esc(t.couple.first)} &amp; ${esc(t.couple.second)}</text>`,
      `<rect x="64" y="54" width="192" height="192" fill="none" stroke="${p.accent2}" stroke-width="1" opacity="0.65"/>
       <rect x="74" y="64" width="172" height="172" fill="${p.accentSoft}"/>
       <text x="160" y="146" text-anchor="middle" fill="${p.accent}" font-family="'Cormorant Garamond',serif" font-size="20" font-style="italic">${esc(t.venue.name)}</text>
       <text x="160" y="174" text-anchor="middle" fill="${p.muted}" font-family="'Plus Jakarta Sans',sans-serif" font-size="8" letter-spacing="2.2">MOMENT 0${index + 1}</text>`
    ];
    return `<div class="inv-art-plate">
      <svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-label="${label}">
        <rect width="320" height="300" fill="${p.surfaceAlt}"/>
        ${motifs[index % motifs.length]}
      </svg>
      <span class="inv-art-caption">${label}</span>
    </div>`;
  }

  return { divider, corner, floralSpray, thumbnailSVG, galleryPlate };
})();
