/* ==========================================================================
   LUXEA — ZERO-DEPENDENCY QR CODE SVG GENERATOR
   Generates genuine scannable QR codes (Model 2, Byte Mode, EC Level L,
   Versions 1–6 up to 134 bytes) directly as crisp inline SVG.
   ========================================================================== */

window.LuxeaQR = (function () {
  /* GF(256) exp/log tables with primitive polynomial 0x11d */
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  /* Version specs for EC Level L: [totalDataCodewords, ecPerBlock, numBlocks, alignPos] */
  const SPECS = {
    1: { data: 19, ec: 7, blocks: 1, align: [] },
    2: { data: 34, ec: 10, blocks: 1, align: [6, 18] },
    3: { data: 55, ec: 15, blocks: 1, align: [6, 22] },
    4: { data: 80, ec: 20, blocks: 1, align: [6, 26] },
    5: { data: 108, ec: 26, blocks: 1, align: [6, 30] },
    6: { data: 136, ec: 18, blocks: 2, align: [6, 34] }
  };

  function encodeUTF8(str) {
    if (window.TextEncoder) return Array.from(new TextEncoder().encode(str));
    const out = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) { out.push(192 | (c >> 6), 128 | (c & 63)); }
      else { out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 6; v++) {
      if (byteLen + 2 <= SPECS[v].data) return v;
    }
    return 6;
  }

  function buildCodewords(text, version) {
    const spec = SPECS[version];
    const bytes = encodeUTF8(text).slice(0, spec.data - 2);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8); // Char count (8 bits for v1-9)
    bytes.forEach((b) => pushBits(b, 8));

    const maxBits = spec.data * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      data.push(byte);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < spec.data) data.push(pads[p++ % 2]);

    // Split into blocks and compute RS EC
    const blockSize = Math.floor(spec.data / spec.blocks);
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = new Uint8Array(data.slice(b * blockSize, (b + 1) * blockSize));
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, spec.ec));
    }

    const out = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < spec.blocks; b++) out.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < spec.blocks; b++) out.push(ecBlocks[b][i]);
    }
    return out;
  }

  function makeMatrix(text) {
    const bytes = encodeUTF8(text);
    const version = pickVersion(bytes.length);
    const size = version * 4 + 17;
    const spec = SPECS[version];
    const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, v, func) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = v ? 1 : 0;
      if (func) isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const dark = inOuter && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setMod(r0 + r, c0 + c, dark ? 1 : 0, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    if (spec.align.length >= 2) {
      for (const ar of spec.align) {
        for (const ac of spec.align) {
          if (isFunc[ar][ac]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setMod(ar + dr, ac + dc, dark ? 1 : 0, true);
            }
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0 ? 1 : 0, true);
      setMod(i, 6, i % 2 === 0 ? 1 : 0, true);
    }

    // Dark module + format reservation
    setMod(size - 8, 8, 1, true);
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      isFunc[8][size - 1 - i] = 1;
      isFunc[size - 1 - i][8] = 1;
    }

    // Place data bits in zig-zag
    const codewords = buildCodewords(text, version);
    const dataBits = [];
    codewords.forEach((cw) => {
      for (let i = 7; i >= 0; i--) dataBits.push((cw >> i) & 1);
    });

    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let lr = 0; lr < 2; lr++) {
          const c = right - lr;
          if (isFunc[r][c]) continue;
          const raw = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          // Mask pattern 0: (r + c) % 2 === 0
          const masked = (r + c) % 2 === 0 ? raw ^ 1 : raw;
          mat[r][c] = masked;
        }
      }
      upward = !upward;
    }

    // Format info for EC Level L (01) + Mask 0 (000) -> 0x77C4 (15 bits MSB first)
    const fmt = 0x77c4;
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      // Copy 1
      if (i < 6) mat[8][i] = bit;
      else if (i < 8) mat[8][i + 1] = bit;
      else mat[8][size - 15 + i] = bit;
      // Copy 2
      if (i < 8) mat[size - 1 - i][8] = bit;
      else if (i < 9) mat[15 - i][8] = bit;
      else mat[14 - i][8] = bit;
    }

    return { mat, size };
  }

  return {
    toSVG(text, opts) {
      const options = Object.assign({ size: 180, fg: '#231A16', bg: '#FFFFFF', quiet: 3 }, opts || {});
      try {
        const { mat, size } = makeMatrix(String(text || 'https://luxeainvite.com'));
        const total = size + options.quiet * 2;
        let path = '';
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (mat[r][c] === 1) {
              path += `M${c + options.quiet},${r + options.quiet}h1v1h-1z`;
            }
          }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${options.size}" height="${options.size}" role="img" aria-label="QR code for invitation link" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${options.bg}"/><path d="${path}" fill="${options.fg}"/></svg>`;
      } catch (err) {
        return `<div style="padding:1rem;border:1px solid #ddd;border-radius:8px;font-size:12px;">QR preview unavailable</div>`;
      }
    }
  };
})();
