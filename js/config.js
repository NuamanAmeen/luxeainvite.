/* ==========================================================================
   LUXEA — CENTRAL BRAND & BUSINESS CONFIGURATION
   Update this single file to change contact info, prices, domain, and music
   across the entire website and every invitation button.
   ========================================================================== */

window.LUXEA_CONFIG = {
  brand: {
    name: 'Luxea',
    fullName: 'Luxea Digital Wedding Invitations',
    tagline: 'Your Love Story. Beautifully Invited.',
    subtitle: 'Interactive wedding invitations crafted with elegance, tradition, and a touch of magic.',
    monogram: 'L',
    year: 2026
  },

  /* WhatsApp is the primary ordering channel.
     Change `number` (and `countryCode` if outside India) here once to update
     every order CTA, custom enquiry button, and mobile sticky action. */
  whatsapp: {
    countryCode: '91',
    number: '9539266516',
    display: '+91 9539266516',
    generalMessage: 'Hello Luxea! I would love to enquire about a personalised digital wedding invitation. Please share your details, pricing, and timeline.',
    customMessage: 'Hello Luxea! I am interested in a bespoke custom digital wedding invitation crafted for our celebration. Could we discuss ideas and pricing?'
  },

  /* Replace '[INSTAGRAM_HANDLE]' with your username (without @) once ready. */
  instagram: {
    handle: '[INSTAGRAM_HANDLE]',
    placeholderToken: '[INSTAGRAM_HANDLE]'
  },

  /* Replace '[WEBSITE_DOMAIN]' once you purchase your domain (e.g., https://luxeainvite.com).
     Until then, sharing links automatically use the current preview URL. */
  domain: {
    url: '[WEBSITE_DOMAIN]',
    placeholderToken: '[WEBSITE_DOMAIN]',
    exampleBase: 'luxeainvite.com'
  },

  /* Editable package pricing — keep placeholder strings until final rates are set. */
  packages: [
    {
      id: 'essential',
      name: 'Essential',
      badge: 'Single Ceremony',
      tagline: 'Gracefully crafted for an intimate wedding day, Nikah, or engagement.',
      price: 'Contact us for pricing',
      priceNote: 'Final quote shared on WhatsApp based on customisation.',
      featured: false,
      features: [
        'Choice of 1 design from all 30 templates',
        'Signature interactive opening animation',
        'Couple names, custom wording & family invite',
        'Date, ceremony time & live countdown',
        'Venue details with Google Maps directions',
        'Background music with guest play/pause toggle',
        'Couple photo gallery',
        'One-tap WhatsApp RSVP link',
        'Personalised shareable link & QR code'
      ],
      ctaLabel: 'Enquire for Essential',
      whatsappMessage: 'Hello Luxea! I am interested in the *Essential* digital invitation package. Please share pricing, hosting terms, and how to get started.'
    },
    {
      id: 'signature',
      name: 'Signature',
      badge: 'Most Popular',
      tagline: 'Designed for multi-day Indian celebrations with distinct ceremonies.',
      price: 'Contact us for pricing',
      priceNote: 'Includes hosting & revision terms confirmed before order.',
      featured: true,
      features: [
        'Everything in the Essential package',
        'Multi-event schedule (Mehendi, Haldi, Sangeet, Nikah, Vivah, Reception)',
        'Individual ceremony times, dress codes & venue maps',
        'Expanded photo gallery & love story timeline',
        'Custom colour & typography refinements',
        'Multilingual support (English, Malayalam, Hindi, Tamil, Urdu, Punjabi & more)',
        'Personalised background song selection',
        'Private preview link before going live',
        'Event-specific guest share links upon request'
      ],
      ctaLabel: 'Enquire for Signature',
      whatsappMessage: 'Hello Luxea! I am interested in the *Signature* multi-event digital invitation package. Please share pricing, edit policy, and timeline.'
    },
    {
      id: 'bespoke',
      name: 'Bespoke',
      badge: 'Couture Studio',
      tagline: 'A one-of-a-kind digital heirloom illustrated exclusively for your love story.',
      price: 'Contact us for pricing',
      priceNote: 'Tailored proposal based on illustration & animation scope.',
      featured: false,
      features: [
        'Everything in the Signature package',
        'Completely original bespoke art direction',
        'Custom illustrations of your venue or couple crest',
        'Choreographed custom opening sequence',
        'Separate pages for distinct wedding celebrations',
        'Optional Save-the-Date & vertical invitation video add-on',
        'Dedicated creative consultation on WhatsApp',
        'Priority turnaround & extended post-publish updates'
      ],
      ctaLabel: 'Commission Bespoke',
      whatsappMessage: 'Hello Luxea! I would love to discuss a *Bespoke* custom-designed wedding invitation. Please share availability and pricing.'
    }
  ],

  /* Editable demo review cards shown during development.
     Replace these placeholder entries with verified customer reviews before launch. */
  demoReviews: [
    {
      name: 'Demo Couple 01 · Nikah',
      date: 'Sample · Feb 2026',
      quote: 'Our families loved tapping the archway to open the invite. Everyone had the schedule and Google Maps directions right inside WhatsApp.'
    },
    {
      name: 'Demo Couple 02 · Kerala Wedding',
      date: 'Sample · Jan 2026',
      quote: 'The ivory and gold kasavu design felt so calm and graceful. Even older relatives opened the link effortlessly without installing any app.'
    },
    {
      name: 'Demo Couple 03 · Royal Vivah',
      date: 'Sample · Dec 2025',
      quote: 'Having Haldi, Mehendi, Sangeet, and the ceremony on one clean link saved us endless back-and-forth messages with out-of-town guests.'
    },
    {
      name: 'Demo Couple 04 · Anand Karaj',
      date: 'Sample · Nov 2025',
      quote: 'Seeing our private preview link before publishing gave us complete peace of mind. Every tiny detail was refined beautifully.'
    },
    {
      name: 'Demo Couple 05 · Modern Reception',
      date: 'Sample · Oct 2025',
      quote: 'Minimal, romantic, and unforgettable. Guests kept replying just to ask where we had our digital invitation designed.'
    }
  ],

  /* Default audio settings — music NEVER auto-plays before user interaction. */
  audio: {
    defaultVolume: 0.28,
    enabledByDefaultAfterOpen: false,
    soundscapes: {
      hindu: { label: 'Sacred Santoor & Tanpura (Instrumental)', bpm: 64 },
      muslim: { label: 'Twilight Oud & Breeze (Instrumental)', bpm: 60 },
      kerala: { label: 'Morning Temple Flute & Chimes (Instrumental)', bpm: 58 },
      sikh: { label: 'Festive Sarod Harmony (Instrumental)', bpm: 72 },
      christian: { label: 'Chapel Harp & Strings (Instrumental)', bpm: 62 },
      modern: { label: 'Velvet Piano & Warm Pad (Instrumental)', bpm: 66 }
    }
  },

  /* Helper functions for generating clean WhatsApp / Instagram / Share URLs */
  getWhatsAppDigits() {
    const raw = String(this.whatsapp.number || '').replace(/\D/g, '');
    const cc = String(this.whatsapp.countryCode || '').replace(/\D/g, '');
    if (!raw || raw.includes('WHATSAPP')) return '';
    if (cc && !raw.startsWith(cc) && raw.length === 10) return cc + raw;
    return raw;
  },

  buildWhatsAppUrl(message, overrideDigits) {
    const digits = overrideDigits
      ? String(overrideDigits).replace(/\D/g, '')
      : this.getWhatsAppDigits();
    const encoded = encodeURIComponent(message || this.whatsapp.generalMessage);
    if (!digits) return '#contact';
    return `https://wa.me/${digits}?text=${encoded}`;
  },

  isInstagramConfigured() {
    return Boolean(this.instagram.handle && this.instagram.handle !== this.instagram.placeholderToken);
  },

  getInstagramUrl() {
    if (!this.isInstagramConfigured()) return null;
    const clean = this.instagram.handle.replace(/^@/, '').trim();
    return `https://instagram.com/${clean}`;
  },

  getShareBaseUrl() {
    if (this.domain.url && this.domain.url !== this.domain.placeholderToken) {
      return this.domain.url.replace(/\/$/, '');
    }
    return window.location.origin === 'null'
      ? `https://${this.domain.exampleBase}`
      : window.location.origin;
  },

  templateOrderMessage(template) {
    return [
      'Hello Luxea! I am interested in ordering your digital wedding invitation.',
      '',
      `Template: ${template.number} — ${template.name}`,
      `Style: ${template.traditionLabel}`,
      '',
      'Please share the details, pricing, and personalisation process.'
    ].join('\n');
  }
};
