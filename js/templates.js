/* ==========================================================================
   LUXEA — 30 ORIGINAL WEDDING INVITATION TEMPLATES
   Each template defines its own colour system, typography, layout variant,
   bespoke artwork motif, interactive opening choreography, and culturally
   respectful default wording and ceremony schedule.
   ========================================================================== */

window.LUXEA_FILTERS = [
  { id: 'all', label: 'All Designs' },
  { id: 'hindu', label: 'Hindu Weddings' },
  { id: 'muslim', label: 'Muslim Weddings' },
  { id: 'sikh', label: 'Sikh Weddings' },
  { id: 'christian', label: 'Christian Weddings' },
  { id: 'south-indian', label: 'South Indian Weddings' },
  { id: 'north-indian', label: 'North Indian Weddings' },
  { id: 'royal', label: 'Royal Weddings' },
  { id: 'minimalist', label: 'Minimalist Weddings' },
  { id: 'floral', label: 'Floral Weddings' },
  { id: 'modern', label: 'Modern Weddings' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'mehendi', label: 'Mehendi' },
  { id: 'haldi', label: 'Haldi' },
  { id: 'nikah', label: 'Nikah' },
  { id: 'ceremony', label: 'Wedding Ceremony' },
  { id: 'reception', label: 'Reception' }
];

window.LUXEA_TEMPLATES = [
  /* ======================= HINDU WEDDING TEMPLATES ======================= */
  {
    id: '01-rajmahal-royale',
    number: '01',
    slug: 'rajmahal-royale',
    name: 'Rajmahal Royale',
    traditionLabel: 'North Indian Hindu Wedding',
    description: 'Carved crimson palace doors, antique gold filigree, and a grand mandap reveal crafted for royal celebrations.',
    categories: ['hindu', 'north-indian', 'royal', 'ceremony', 'reception', 'mehendi', 'haldi'],
    openingType: 'palace-doors',
    openingLabel: 'Carved Palace Doors',
    openingHint: 'Tap the palace doors to enter',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#FBF6EE',
      surface: '#FFFFFF',
      surfaceAlt: '#F4EAE0',
      ink: '#311417',
      muted: '#6E4F4B',
      accent: '#8B1E2D',
      accent2: '#B88B44',
      accentSoft: 'rgba(139, 30, 45, 0.08)',
      border: 'rgba(184, 139, 68, 0.35)',
      openingBg: '#4A0E17',
      openingInk: '#F4DFB6',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Raghav', second: 'Meenakshi', short: 'R & M' },
    greeting: 'Shubh Vivah',
    multilingual: {
      en: { label: 'English', greeting: 'Shubh Vivah', inviteLine: 'With the blessings of our elders and families, we joyfully invite you to celebrate the wedding of our beloved children.' },
      hi: { label: 'हिन्दी', greeting: 'शुभ विवाह', inviteLine: 'बड़ों के आशीर्वाद और स्नेह के साथ, हम आपको इस पावन विवाह उत्सव में सपरिवार सादर आमंत्रित करते हैं।' }
    },
    family: 'Together with Mrs. Sunita & Mr. Vikramaditya Rathore and Mrs. Kavita & Mr. Harshvardhan Kapoor',
    message: 'With the blessings of our elders and families, we joyfully invite you to celebrate the sacred union of Raghav and Meenakshi amidst palace lights, timeless rituals, and cherished company.',
    dateISO: '2027-02-18T19:00:00+05:30',
    dateDisplay: 'Thursday, 18 February 2027',
    timeDisplay: 'Baraat 5:30 PM · Muhurat 7:15 PM · Reception 8:30 PM',
    venue: {
      name: 'Samode Heritage Courtyard',
      address: 'Amber Palace Road, Jaipur, Rajasthan 302002',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amber+Palace+Road+Jaipur+Rajasthan'
    },
    events: [
      { name: 'Haldi Morning', date: '17 Feb 2027', time: '10:30 AM', venue: 'The Fountain Terrace', dress: 'Marigold Yellow & Ivory', desc: 'A sun-drenched morning of turmeric blessings, folk songs, and floral showers.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan' },
      { name: 'Mehendi & Sangeet', date: '17 Feb 2027', time: '6:30 PM', venue: 'Diwan-e-Khas Lawn', dress: 'Regal Jewel Tones', desc: 'An evening of henna artistry, live melodies, and family dances beneath lanterns.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan' },
      { name: 'Shubh Vivah Ceremony', date: '18 Feb 2027', time: '7:15 PM', venue: 'The Grand Mandap Courtyard', dress: 'Traditional Crimson, Gold & Ivory', desc: 'The sacred pheras and varmala celebrated under a floral royal canopy.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amber+Palace+Road+Jaipur+Rajasthan' },
      { name: 'Royal Reception Banquet', date: '19 Feb 2027', time: '8:00 PM', venue: 'Sheesh Mahal Pavilion', dress: 'Formal Heritage Attire', desc: 'A candlelit dinner celebrating the newlyweds with music and toasts.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan' }
    ],
    story: [
      { year: '2023', title: 'First Conversation in Udaipur', text: 'A chance meeting at a friend’s winter wedding turned into a three-hour walk by Lake Pichola.' },
      { year: '2025', title: 'Families Came Together', text: 'Two cities, one warm Sunday lunch, and endless cups of masala chai sealed the bond.' },
      { year: '2026', title: 'The Proposal at Dusk', text: 'Beneath lantern light on a quiet heritage terrace, Raghav asked and Meenakshi said yes.' }
    ],
    closing: 'With warmth, gratitude, and the blessings of our families, we await your gracious presence.'
  },
  {
    id: '02-sacred-lotus',
    number: '02',
    slug: 'sacred-lotus',
    name: 'Sacred Lotus',
    traditionLabel: 'Hindu Traditional Wedding',
    description: 'Delicate ivory, crimson, and antique gold framed by a blooming sacred lotus animation.',
    categories: ['hindu', 'floral', 'ceremony', 'engagement'],
    openingType: 'lotus-bloom',
    openingLabel: 'Blooming Lotus',
    openingHint: 'Tap the lotus to bloom',
    layoutVariant: 'arch-portrait',
    particleType: 'petals',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#FDF8F4',
      surface: '#FFFFFF',
      surfaceAlt: '#F7ECE6',
      ink: '#3B1820',
      muted: '#7A545B',
      accent: '#A42C3D',
      accent2: '#C39A55',
      accentSoft: 'rgba(164, 44, 61, 0.08)',
      border: 'rgba(195, 154, 85, 0.36)',
      openingBg: '#FDF3EC',
      openingInk: '#6B1B28',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Aditi', second: 'Pranav', short: 'A & P' },
    greeting: 'With Divine Blessings',
    multilingual: {
      en: { label: 'English', greeting: 'With Divine Blessings', inviteLine: 'Request the honour of your presence as two hearts unite in grace, devotion, and lifelong companionship.' },
      hi: { label: 'हिन्दी', greeting: 'मंगल परिणय', inviteLine: 'ईश्वर की कृपा और परिजनों के आशीर्वाद से हमारे विवाह समारोह में आपकी गरिमामयी उपस्थिति सादर प्रार्थनीय है।' }
    },
    family: 'Mrs. Radha & Mr. Sudhir Kulkarni · Mrs. Shalini & Mr. Anand Deshmukh',
    message: 'Like a lotus opening gracefully to the morning sun, we invite you to witness the beginning of our forever as we exchange sacred vows surrounded by loved ones.',
    dateISO: '2027-01-29T11:15:00+05:30',
    dateDisplay: 'Friday, 29 January 2027',
    timeDisplay: 'Muhurat 11:15 AM · Lunch Banquet 1:00 PM',
    venue: {
      name: 'The Lotus Conservatory',
      address: 'Koregaon Park, Pune, Maharashtra 411001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune+Maharashtra'
    },
    events: [
      { name: 'Engagement & Tilak', date: '28 Jan 2027', time: '5:30 PM', venue: 'Veranda Hall', dress: 'Pastel Silk & Ivory', desc: 'A gentle ceremonial evening exchanging rings and family blessings.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune' },
      { name: 'Wedding Ceremony', date: '29 Jan 2027', time: '11:15 AM', venue: 'Main Floral Mandap', dress: 'Traditional Crimson, Gold or Blush', desc: 'Sacred Vedic rituals accompanied by soft classical music and floral petals.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune' },
      { name: 'Traditional Wedding Feast', date: '29 Jan 2027', time: '1:00 PM', venue: 'Garden Pavilion', dress: 'Festive Traditional', desc: 'A warm celebratory feast with regional delicacies and sweets.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune' }
    ],
    story: [
      { year: '2022', title: 'Art Gallery Afternoon', text: 'Both paused in front of the same botanical painting, laughing over coffee minutes later.' },
      { year: '2025', title: 'A Quiet Promise', text: 'A sunrise walk by the river became the moment we knew our lives belonged together.' }
    ],
    closing: 'Your blessings are the most cherished gift we could receive on this sacred day.'
  },
  {
    id: '03-seven-sacred-steps',
    number: '03',
    slug: 'seven-sacred-steps',
    name: 'The Seven Sacred Steps',
    traditionLabel: 'Hindu Wedding · Saptapadi',
    description: 'Inspired by the seven wedding vows — seven golden lights illuminate one by one to reveal the invitation.',
    categories: ['hindu', 'north-indian', 'minimalist', 'ceremony'],
    openingType: 'seven-steps',
    openingLabel: 'Seven Glowing Vows',
    openingHint: 'Tap to illuminate the seven steps',
    layoutVariant: 'storybook',
    particleType: 'gold-dust',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#1A1412',
      surface: '#241B18',
      surfaceAlt: '#2E221D',
      ink: '#F6EDE1',
      muted: '#C7B4A0',
      accent: '#D8AE63',
      accent2: '#A8503D',
      accentSoft: 'rgba(216, 174, 99, 0.12)',
      border: 'rgba(216, 174, 99, 0.34)',
      openingBg: '#120D0B',
      openingInk: '#EBD09B',
      isDark: true
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Siddharth', second: 'Ishita', short: 'S & I' },
    greeting: 'Saptapadi · Seven Promises',
    family: 'Invited with love by the Sharma and Verma families',
    message: 'Seven sacred steps toward companionship, strength, joy, family, and unwavering love. Come share the evening as we walk them together.',
    dateISO: '2027-03-06T18:30:00+05:30',
    dateDisplay: 'Saturday, 6 March 2027',
    timeDisplay: 'Pheras at Sunset · 6:30 PM',
    venue: {
      name: 'The Sacred Fire Lawn',
      address: 'Chhatarpur Estate, New Delhi 110074',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi'
    },
    events: [
      { name: 'Varmala at Twilight', date: '6 Mar 2027', time: '5:45 PM', venue: 'Reflection Pool', dress: 'Ivory, Gold & Terracotta', desc: 'Garland exchange as dusk settles over the courtyard lanterns.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi' },
      { name: 'Saptapadi & Pheras', date: '6 Mar 2027', time: '6:30 PM', venue: 'Sacred Fire Lawn', dress: 'Traditional Festive', desc: 'Seven vows recited around the ceremonial fire with intimate family seating.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi' },
      { name: 'Starlight Dinner', date: '6 Mar 2027', time: '8:30 PM', venue: 'Cypress Court', dress: 'Evening Heritage', desc: 'A refined open-air supper under warm string lights.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi' }
    ],
    story: [
      { year: 'I–II', title: 'Nourishment & Strength', text: 'Choosing to support one another in every quiet morning and bold chapter.' },
      { year: 'III–V', title: 'Joy, Family & Grace', text: 'Building a home filled with laughter, kindness, and deep respect.' },
      { year: 'VI–VII', title: 'Lifelong Friendship', text: 'Walking side by side as partners and best friends for a lifetime.' }
    ],
    closing: 'Seven vows, one journey, and a lifetime of gratitude for sharing this night with us.'
  },
  {
    id: '04-marigold-courtyard',
    number: '04',
    slug: 'marigold-courtyard',
    name: 'Marigold Courtyard',
    traditionLabel: 'North Indian Festive Wedding',
    description: 'Vibrant marigold garlands, warm sunlit ochre, and a parting floral curtain filled with wedding joy.',
    categories: ['hindu', 'north-indian', 'floral', 'haldi', 'mehendi', 'ceremony'],
    openingType: 'marigold-curtain',
    openingLabel: 'Marigold Curtain Reveal',
    openingHint: 'Tap to part the marigold garlands',
    layoutVariant: 'festive-cards',
    particleType: 'marigold',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#FFF9EC',
      surface: '#FFFFFF',
      surfaceAlt: '#FDF0D1',
      ink: '#40250D',
      muted: '#7B5A33',
      accent: '#C96D12',
      accent2: '#9E2A2B',
      accentSoft: 'rgba(201, 109, 18, 0.10)',
      border: 'rgba(201, 109, 18, 0.30)',
      openingBg: '#FCE8B8',
      openingInk: '#592C0C',
      isDark: false
    },
    fonts: { display: 'Playfair Display', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Karan', second: 'Niharika', short: 'K & N' },
    greeting: 'Sunlit Beginnings',
    family: 'Warmly invited by the Malhotra & Joshi families',
    message: 'Bring your brightest smiles, dancing feet, and favourite festive colours for a joyful weekend scented with fresh marigolds and jasmine.',
    dateISO: '2027-02-12T10:00:00+05:30',
    dateDisplay: 'Friday, 12 February 2027',
    timeDisplay: 'Haldi 10:00 AM · Mehendi 4:00 PM',
    venue: {
      name: 'Bawadi Courtyard Gardens',
      address: 'Civil Lines, Udaipur, Rajasthan 313001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Civil+Lines+Udaipur+Rajasthan'
    },
    events: [
      { name: 'Haldi Phoolon Wali', date: '12 Feb 2027', time: '10:00 AM', venue: 'Sunny Mango Lawn', dress: 'Yellow, Mustard & Sunshine', desc: 'A laughter-filled morning of flower petals, dhol beats, and fresh lemonade.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan' },
      { name: 'Mehendi Courtyard', date: '12 Feb 2027', time: '4:00 PM', venue: 'Terracotta Veranda', dress: 'Sage, Coral or Floral', desc: 'Henna artists, chai stalls, and acoustic folk melodies under marigold canopies.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan' },
      { name: 'Wedding Morning Pheras', date: '13 Feb 2027', time: '11:00 AM', venue: 'Bawadi Courtyard', dress: 'Traditional Festive Silk', desc: 'A joyful daytime ceremony bathed in golden winter sunshine.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan' }
    ],
    story: [
      { year: '2022', title: 'Chai & Monsoon Traffic', text: 'Shared an umbrella outside a bookshop in Delhi and forgot all about the rain.' },
      { year: '2026', title: 'Forever Starts Sunny', text: 'Every celebration since has felt just like a courtyard in full bloom.' }
    ],
    closing: 'Come celebrate under the marigolds — your laughter will make our home complete.'
  },
  {
    id: '05-peacock-palace',
    number: '05',
    slug: 'peacock-palace',
    name: 'Peacock Palace',
    traditionLabel: 'Royal Indian Wedding',
    description: 'Deep teal, sapphire, and antique gold with an unfolding decorative peacock fan reveal.',
    categories: ['hindu', 'royal', 'north-indian', 'reception', 'mehendi'],
    openingType: 'peacock-fan',
    openingLabel: 'Peacock Fan Reveal',
    openingHint: 'Tap to unfold the royal fan',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#F4F8F7',
      surface: '#FFFFFF',
      surfaceAlt: '#E6F0EE',
      ink: '#0F2B30',
      muted: '#48686E',
      accent: '#0E5B62',
      accent2: '#C49A48',
      accentSoft: 'rgba(14, 91, 98, 0.09)',
      border: 'rgba(196, 154, 72, 0.38)',
      openingBg: '#0B2F36',
      openingInk: '#F0D59B',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Vikram', second: 'Aishwarya', short: 'V & A' },
    greeting: 'A Royal Soirée',
    family: 'Mrs. Deepa & Mr. Arvind Singhania · Mrs. Nandini & Mr. Rajeshwari Nair',
    message: 'Inspired by regal courtyard mosaics and jewel-toned silks, we invite you to celebrate the union of Vikram and Aishwarya.',
    dateISO: '2027-04-10T19:00:00+05:30',
    dateDisplay: 'Saturday, 10 April 2027',
    timeDisplay: 'Sangeet 6:30 PM · Wedding 11 Apr',
    venue: {
      name: 'Mor Bagh Pavilion',
      address: 'Fateh Sagar Road, Udaipur, Rajasthan 313004',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Udaipur'
    },
    events: [
      { name: 'Royal Mehendi', date: '10 Apr 2027', time: '2:00 PM', venue: 'Emerald Arcade', dress: 'Teal, Ivory & Gold', desc: 'Intricate henna patterns and harp-infused folk music.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur' },
      { name: 'Sangeet Gala', date: '10 Apr 2027', time: '7:30 PM', venue: 'Peacock Ballroom', dress: 'Evening Glam', desc: 'Music, performances, and champagne toasts by the lake.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur' },
      { name: 'Wedding Ceremony', date: '11 Apr 2027', time: '11:00 AM', venue: 'Mor Bagh Pavilion', dress: 'Traditional Silk & Heritage', desc: 'Traditional ceremony beneath carved pillars and soft floral drapes.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur' }
    ],
    story: [
      { year: '2021', title: 'Lakeside Jazz Evening', text: 'Introduced by mutual friends, stayed long past closing talking about travel and architecture.' },
      { year: '2026', title: 'Our Royal Beginning', text: 'Returning to the city that first inspired our story.' }
    ],
    closing: 'With love and elegance, we look forward to welcoming you beneath the royal arches.'
  },
  {
    id: '06-crimson-mandap',
    number: '06',
    slug: 'crimson-mandap',
    name: 'Crimson Mandap',
    traditionLabel: 'Hindu Wedding Ceremony',
    description: 'Deep sindoor crimson and fine gold framing with a ceremonial velvet curtain lifting to reveal the mandap.',
    categories: ['hindu', 'north-indian', 'royal', 'ceremony'],
    openingType: 'mandap-curtain',
    openingLabel: 'Ceremonial Curtain Lift',
    openingHint: 'Tap to lift the ceremonial curtain',
    layoutVariant: 'arch-portrait',
    particleType: 'rose',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#FAF3EF',
      surface: '#FFFFFF',
      surfaceAlt: '#F2E3DC',
      ink: '#340F12',
      muted: '#724649',
      accent: '#9B1B27',
      accent2: '#C89B4F',
      accentSoft: 'rgba(155, 27, 39, 0.08)',
      border: 'rgba(200, 155, 79, 0.40)',
      openingBg: '#641119',
      openingInk: '#F6DFB1',
      isDark: false
    },
    fonts: { display: 'Playfair Display', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Rohan', second: 'Anjali', short: 'R & A' },
    greeting: 'Shubh Lagna',
    family: 'Mrs. Poonam & Mr. Sanjay Agarwal request your blessings',
    message: 'Beneath a crimson canopy draped in fresh roses and golden bells, Rohan and Anjali begin their journey as husband and wife.',
    dateISO: '2027-02-25T19:30:00+05:30',
    dateDisplay: 'Thursday, 25 February 2027',
    timeDisplay: 'Varmala 7:30 PM · Dinner 8:30 PM',
    venue: {
      name: 'Gulmohar Heritage Lawn',
      address: 'Banjara Hills, Hyderabad, Telangana 500034',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad'
    },
    events: [
      { name: 'Baraat Welcome', date: '25 Feb 2027', time: '6:00 PM', venue: 'Main Courtyard Gate', dress: 'Festive Traditional', desc: 'A celebratory procession greeting the groom’s family with music and sweets.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad' },
      { name: 'Mandap Ceremony', date: '25 Feb 2027', time: '7:30 PM', venue: 'The Crimson Mandap', dress: 'Crimson, Gold, Ivory or Emerald', desc: 'Traditional wedding ceremony illuminated by warm diyas and floral garlands.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad' },
      { name: 'Celebration Dinner', date: '25 Feb 2027', time: '8:30 PM', venue: 'Grand Pavilion', dress: 'Formal Indian Attire', desc: 'A curated royal banquet prepared for family and dear friends.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad' }
    ],
    story: [
      { year: '2023', title: 'Festive Lights in Hyderabad', text: 'Met during Diwali festivities over warm mithai and effortless conversation.' },
      { year: '2026', title: 'Two Families, One Celebration', text: 'Ready to begin our brightest chapter beneath the mandap.' }
    ],
    closing: 'Your presence and blessings mean the world to both our families.'
  },
  {
    id: '07-kasavu-grace',
    number: '07',
    slug: 'kasavu-grace',
    name: 'Kasavu Grace',
    traditionLabel: 'Kerala Hindu Wedding',
    description: 'Ivory and kasavu gold inspired by Kerala heritage, jasmine strings, and a carved wooden doorway reveal.',
    categories: ['hindu', 'south-indian', 'minimalist', 'ceremony'],
    openingType: 'kerala-door',
    openingLabel: 'Kerala Heritage Doorway',
    openingHint: 'Tap the carved doorway to open',
    layoutVariant: 'minimal-center',
    particleType: 'jasmine',
    soundscape: 'kerala',
    photo: 'assets/images/couple-kerala.png',
    palette: {
      bg: '#FBF9F2',
      surface: '#FFFFFF',
      surfaceAlt: '#F3EFE1',
      ink: '#2E261B',
      muted: '#6E6352',
      accent: '#A98336',
      accent2: '#4A5F47',
      accentSoft: 'rgba(169, 131, 54, 0.10)',
      border: 'rgba(169, 131, 54, 0.36)',
      openingBg: '#4E311D',
      openingInk: '#F3DEAA',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Arjun', second: 'Ananya', short: 'A & A' },
    greeting: 'Shubha Muhurtham',
    multilingual: {
      en: { label: 'English', greeting: 'Shubha Muhurtham', inviteLine: 'With the blessings of elders and family, we cordially invite you to the wedding ceremony of Arjun and Ananya.' },
      ml: { label: 'മലയാളം', greeting: 'ശുഭ മുഹൂർത്തം', inviteLine: 'പ്രിയപ്പെട്ടവരുടെ ആശീർവാദങ്ങളോടും സ്നേഹത്തോടും കൂടി അർജുന്റെയും അനന്യയുടെയും വിവാഹ മംഗളകർമ്മത്തിലേക്ക് സസ്നേഹം ക്ഷണിക്കുന്നു.' }
    },
    family: 'Mrs. Lakshmi & Mr. Krishnan Nair · Mrs. Meera & Mr. Muralidharan Menon',
    message: 'Amid the fragrance of fresh mullapoo, soft morning flute melodies, and golden kasavu borders, we warmly invite you to grace the marriage of Arjun and Ananya.',
    dateISO: '2027-01-24T09:45:00+05:30',
    dateDisplay: 'Sunday, 24 January 2027',
    timeDisplay: 'Muhurtham 9:45 AM – 10:30 AM · Sadhya 12:00 PM',
    venue: {
      name: 'Nalukettu Heritage Courtyard',
      address: 'Panampilly Nagar, Kochi, Kerala 682036',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Panampilly+Nagar+Kochi+Kerala'
    },
    events: [
      { name: 'Thalikettu & Muhurtham', date: '24 Jan 2027', time: '9:45 AM', venue: 'Traditional Mandapam', dress: 'Kasavu Saree, Mundu & Pastel Silk', desc: 'A serene morning Kerala wedding ceremony accompanied by traditional nadaswaram.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Panampilly+Nagar+Kochi+Kerala' },
      { name: 'Traditional Wedding Sadhya', date: '24 Jan 2027', time: '12:00 PM', venue: 'Heritage Dining Hall', dress: 'Traditional Attire', desc: 'A sumptuous banana-leaf feast celebrating Kerala culinary heritage.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kochi+Kerala' },
      { name: 'Evening Tea Reception', date: '24 Jan 2027', time: '5:30 PM', venue: 'Backwater Veranda', dress: 'Ivory, Sage or Soft Gold', desc: 'Warm lights, family portraits, and evening conversations by the lawn.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kochi+Kerala' }
    ],
    story: [
      { year: '2022', title: 'Fort Kochi Evening', text: 'Over filter coffee and coastal rain, two architects discovered a shared love for quiet spaces.' },
      { year: '2026', title: 'Coming Home to Tradition', text: 'Celebrating our union beneath the warm wooden rafters of a classic Kerala home.' }
    ],
    closing: 'With folded hands and joyful hearts, we await your gracious presence and blessings.'
  },
  {
    id: '08-nilavilakku',
    number: '08',
    slug: 'nilavilakku',
    name: 'Nilavilakku',
    traditionLabel: 'Kerala Traditional Wedding',
    description: 'Graceful brass lamp artistry bathed in warm golden light on a soft cream canvas.',
    categories: ['hindu', 'south-indian', 'minimalist', 'ceremony'],
    openingType: 'nilavilakku-lamp',
    openingLabel: 'Illuminating Brass Lamp',
    openingHint: 'Tap to light the Nilavilakku',
    layoutVariant: 'minimal-center',
    particleType: 'jasmine',
    soundscape: 'kerala',
    photo: 'assets/images/couple-kerala.png',
    palette: {
      bg: '#FAF6EC',
      surface: '#FFFFFF',
      surfaceAlt: '#F1E8D2',
      ink: '#312312',
      muted: '#6E5A3D',
      accent: '#B07D2B',
      accent2: '#6E4C1E',
      accentSoft: 'rgba(176, 125, 43, 0.10)',
      border: 'rgba(176, 125, 43, 0.35)',
      openingBg: '#23170D',
      openingInk: '#F6DCA1',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Dev', second: 'Meera', short: 'D & M' },
    greeting: 'A Lamp Lit in Blessing',
    multilingual: {
      en: { label: 'English', greeting: 'A Lamp Lit in Blessing', inviteLine: 'As the ceremonial lamp glows bright, we invite you to bless our union and share in our family’s joy.' },
      ml: { label: 'മലയാളം', greeting: 'മംഗള ദീപം', inviteLine: 'വിളക്കിന്റെ ശുഭപ്രകാശത്തിൽ ദേവിന്റെയും മീരയുടെയും വിവാഹത്തിൽ പങ്കുചേർന്ന് അനുഗ്രഹിക്കുവാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.' }
    },
    family: 'Mrs. Savithri & Mr. Madhavan Pillai · Mrs. Uma & Mr. Jayachandran Nambiar',
    message: 'Guided by the timeless glow of the traditional brass lamp, we warmly welcome you to join our morning ceremony and sadhya.',
    dateISO: '2027-03-14T10:15:00+05:30',
    dateDisplay: 'Sunday, 14 March 2027',
    timeDisplay: 'Muhurtham 10:15 AM · Sadhya 12:15 PM',
    venue: {
      name: 'Kowdiar Heritage Hall',
      address: 'Kowdiar, Thiruvananthapuram, Kerala 695003',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kowdiar+Thiruvananthapuram+Kerala'
    },
    events: [
      { name: 'Lighting of the Lamp & Muhurtham', date: '14 Mar 2027', time: '10:15 AM', venue: 'Main Hall', dress: 'Kasavu & Traditional Gold', desc: 'A calm, graceful ceremony illuminated by brass lamps and jasmine blossoms.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kowdiar+Thiruvananthapuram' },
      { name: 'Wedding Sadhya', date: '14 Mar 2027', time: '12:15 PM', venue: 'Courtyard Dining Pavilion', dress: 'Traditional Attire', desc: 'Classic 24-course Kerala feast served on fresh plantain leaves.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Thiruvananthapuram' }
    ],
    story: [
      { year: '2023', title: 'Morning Temple Walk', text: 'Met through family friends and immediately felt an easy, unspoken calm.' },
      { year: '2026', title: 'New Dawn Together', text: 'Stepping into married life with gratitude and light.' }
    ],
    closing: 'May your presence bring warmth and grace to our auspicious beginning.'
  },
  {
    id: '09-kolam-kalyanam',
    number: '09',
    slug: 'kolam-kalyanam',
    name: 'Kolam Kalyanam',
    traditionLabel: 'Tamil Hindu Wedding',
    description: 'Traditional Tamil kolam linework that draws itself across the screen into deep silk hues and ivory.',
    categories: ['hindu', 'south-indian', 'ceremony', 'floral'],
    openingType: 'kolam-draw',
    openingLabel: 'Self-Drawing Kolam',
    openingHint: 'Tap to trace the wedding kolam',
    layoutVariant: 'temple-scroll',
    particleType: 'jasmine',
    soundscape: 'kerala',
    photo: 'assets/images/couple-kerala.png',
    palette: {
      bg: '#FCF8F2',
      surface: '#FFFFFF',
      surfaceAlt: '#F5EAE1',
      ink: '#3A1916',
      muted: '#734F4A',
      accent: '#9C2B27',
      accent2: '#C19037',
      accentSoft: 'rgba(156, 43, 39, 0.08)',
      border: 'rgba(193, 144, 55, 0.36)',
      openingBg: '#5C1B19',
      openingInk: '#FDF3DF',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Karthik', second: 'Subhashree', short: 'K & S' },
    greeting: 'Thirumana Azhaipithazh',
    multilingual: {
      en: { label: 'English', greeting: 'Thirumana Azhaipithazh', inviteLine: 'We joyfully solicit your esteemed presence with family and friends to bless the auspicious wedding of Karthik and Subhashree.' },
      ta: { label: 'தமிழ்', greeting: 'திருமண அழைப்பிதழ்', inviteLine: 'பெரியோர்களின் ஆசியுடன் கார்த்திக் மற்றும் சுபஸ்ரீ திருமண விழாவில் தாங்கள் குடும்பத்தினருடன் கலந்துகொண்டு வாழ்த்தும்படி அன்புடன் அழைக்கிறோம்.' }
    },
    family: 'Mrs. Padma & Mr. Venkatesh Iyer · Mrs. Revathi & Mr. Sundaram Iyer',
    message: 'Adorned with hand-drawn kolams, fragrant jasmine venis, and classical melodies, our families invite you to celebrate this auspicious Tamil wedding.',
    dateISO: '2027-02-07T09:00:00+05:30',
    dateDisplay: 'Sunday, 7 February 2027',
    timeDisplay: 'Muhurtham 9:00 AM – 10:30 AM · Virundhu 12:00 PM',
    venue: {
      name: 'Mylapore Heritage Mandapam',
      address: 'Luz Church Road, Mylapore, Chennai, Tamil Nadu 600004',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mylapore+Chennai+Tamil+Nadu'
    },
    events: [
      { name: 'Nichayathartham & Reception', date: '6 Feb 2027', time: '6:30 PM', venue: 'Main Auditorium', dress: 'Kanjeevaram & Classic Silk', desc: 'Formal betrothal followed by an evening reception and classical concert.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mylapore+Chennai' },
      { name: 'Kashi Yatra & Oonjal', date: '7 Feb 2027', time: '7:45 AM', venue: 'Mandapam Courtyard', dress: 'Traditional Silk', desc: 'Joyful traditional customs filled with family banter and songs.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mylapore+Chennai' },
      { name: 'Muhurtham & Kalyana Virundhu', date: '7 Feb 2027', time: '9:00 AM', venue: 'Main Mandapam', dress: 'Traditional South Indian', desc: 'Sacred mangalsutra ceremony followed by a traditional banana-leaf feast.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mylapore+Chennai' }
    ],
    story: [
      { year: '2022', title: 'December Music Season', text: 'First spoke over degree coffee outside a Mylapore sabha.' },
      { year: '2026', title: 'A Timeless Duet', text: 'Beginning our lifelong harmony in the neighbourhood where it started.' }
    ],
    closing: 'With gratitude and devotion, we eagerly await your blessings and warm company.'
  },
  {
    id: '10-temple-bells',
    number: '10',
    slug: 'temple-bells',
    name: 'Temple Bells',
    traditionLabel: 'South Indian Heritage Wedding',
    description: 'Rich vermilion, antique brass, and towering temple doors opening slowly to reveal golden light.',
    categories: ['hindu', 'south-indian', 'royal', 'ceremony'],
    openingType: 'temple-doors',
    openingLabel: 'Carved Temple Doors',
    openingHint: 'Tap to part the temple doors',
    layoutVariant: 'temple-scroll',
    particleType: 'gold-dust',
    soundscape: 'kerala',
    photo: 'assets/images/couple-kerala.png',
    palette: {
      bg: '#F9F2E8',
      surface: '#FFFFFF',
      surfaceAlt: '#EFE1D0',
      ink: '#311510',
      muted: '#6E4C40',
      accent: '#7D1E1E',
      accent2: '#C29032',
      accentSoft: 'rgba(125, 30, 30, 0.08)',
      border: 'rgba(194, 144, 50, 0.42)',
      openingBg: '#3D1510',
      openingInk: '#F1D494',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Varun', second: 'Nandini', short: 'V & N' },
    greeting: 'Shubha Kalyanam',
    family: 'Mrs. Saraswati & Mr. Narayana Rao · Mrs. Geetha & Mr. Srinivas Reddy',
    message: 'As temple bells chime softly at sunrise, we warmly invite you to witness the sacred marriage of Varun and Nandini.',
    dateISO: '2027-03-21T08:30:00+05:30',
    dateDisplay: 'Sunday, 21 March 2027',
    timeDisplay: 'Muhurtham 8:30 AM · Feast 11:30 AM',
    venue: {
      name: 'Kalyana Mantapa Heritage',
      address: 'Jayanagar, Bengaluru, Karnataka 560041',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jayanagar+Bengaluru+Karnataka'
    },
    events: [
      { name: 'Pellikuturu & Sangeet', date: '20 Mar 2027', time: '6:00 PM', venue: 'Veranda Court', dress: 'Silk & Antique Gold', desc: 'Blessings, garlands, and live veena recital.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jayanagar+Bengaluru' },
      { name: 'Sacred Muhurtham', date: '21 Mar 2027', time: '8:30 AM', venue: 'Main Mantapa', dress: 'Traditional Kanjeevaram & Dhoti', desc: 'Traditional ceremony accompanied by temple chimes and jasmine rain.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jayanagar+Bengaluru' }
    ],
    story: [
      { year: '2023', title: 'Heritage Walk in Hampi', text: 'Shared a love for South Indian stone sculpture and slow mornings.' },
      { year: '2026', title: 'Rooted in Grace', text: 'Uniting two families in tradition and warmth.' }
    ],
    closing: 'May your blessings resonate with us always, just like morning temple bells.'
  },
  {
    id: '11-bengali-shubho-bibaho',
    number: '11',
    slug: 'bengali-shubho-bibaho',
    name: 'Bengali Shubho Bibaho',
    traditionLabel: 'Bengali Hindu Wedding',
    description: 'Pure ivory, sindoor red, and delicate unfolding alpona artwork celebrating Bengali wedding artistry.',
    categories: ['hindu', 'north-indian', 'floral', 'ceremony', 'reception'],
    openingType: 'alpona-unfold',
    openingLabel: 'Unfolding Alpona Mandala',
    openingHint: 'Tap to unfold the alpona',
    layoutVariant: 'arch-portrait',
    particleType: 'petals',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#FFFCFA',
      surface: '#FFFFFF',
      surfaceAlt: '#FAEDED',
      ink: '#3A1116',
      muted: '#784E52',
      accent: '#B31D28',
      accent2: '#D0A25E',
      accentSoft: 'rgba(179, 29, 40, 0.08)',
      border: 'rgba(179, 29, 40, 0.25)',
      openingBg: '#FFF5F2',
      openingInk: '#9C1822',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Sourav', second: 'Rituparna', short: 'S & R' },
    greeting: 'Shubho Bibaho',
    multilingual: {
      en: { label: 'English', greeting: 'Shubho Bibaho', inviteLine: 'With love, warmth, and the blessings of our elders, we invite you to join the wedding celebration of Sourav and Rituparna.' },
      bn: { label: 'বাংলা', greeting: 'শুভ বিবাহ', inviteLine: 'বড়দের আশীর্বাদ ও ভালোবাসায় সৌরভ ও ঋতুপর্ণার শুভ বিবাহ অনুষ্ঠানে আপনাদের সাদর আমন্ত্রণ।' }
    },
    family: 'Mrs. Mousumi & Mr. Debashis Banerjee · Mrs. Aparna & Mr. Subrata Sen',
    message: 'Painted with white alpona, fragrant rajanigandha, and timeless Bengali warmth, come bless the union of Sourav and Rituparna.',
    dateISO: '2027-02-20T19:00:00+05:30',
    dateDisplay: 'Saturday, 20 February 2027',
    timeDisplay: 'Gaye Holud 10:00 AM · Shubho Drishti 7:00 PM',
    venue: {
      name: 'Ballygunge Courtyard House',
      address: 'Ballygunge Place, Kolkata, West Bengal 700019',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ballygunge+Kolkata+West+Bengal'
    },
    events: [
      { name: 'Gaye Holud', date: '20 Feb 2027', time: '10:00 AM', venue: 'Sunny Terrace', dress: 'Yellow & Red Cotton Silk', desc: 'Turmeric ceremony, conch shells, and joyful family laughter.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ballygunge+Kolkata' },
      { name: 'Shubho Drishti & Saat Paak', date: '20 Feb 2027', time: '7:00 PM', venue: 'Alpona Courtyard', dress: 'Red & White Heritage Silk', desc: 'Traditional Bengali wedding rituals accompanied by shehnai melodies.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ballygunge+Kolkata' },
      { name: 'Bou Bhaat Reception', date: '22 Feb 2027', time: '7:30 PM', venue: 'Heritage Ballroom', dress: 'Evening Traditional', desc: 'An affectionate welcome dinner featuring classic Bengali feasts.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kolkata' }
    ],
    story: [
      { year: '2022', title: 'College Street Bookstores', text: 'Reached for the exact same poetry anthology on a rainy Kolkata afternoon.' },
      { year: '2026', title: 'Two Stories Entwined', text: 'Celebrating our love wrapped in red, white, and nostalgia.' }
    ],
    closing: 'We eagerly await your presence, laughter, and heartfelt blessings.'
  },
  {
    id: '12-royal-rajasthani-vivah',
    number: '12',
    slug: 'royal-rajasthani-vivah',
    name: 'Royal Rajasthani Vivah',
    traditionLabel: 'Rajasthan Heritage Wedding',
    description: 'Ornate sandstone jharokha arches, deep royal garnet, and antique gold textures.',
    categories: ['hindu', 'north-indian', 'royal', 'ceremony', 'reception'],
    openingType: 'jharokha-arch',
    openingLabel: 'Royal Jharokha Window',
    openingHint: 'Tap to open the royal jharokha',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'hindu',
    photo: 'assets/images/couple-hindu.png',
    palette: {
      bg: '#F8EFE3',
      surface: '#FFFBF5',
      surfaceAlt: '#EEDCC8',
      ink: '#3A1914',
      muted: '#744D40',
      accent: '#822026',
      accent2: '#B9853A',
      accentSoft: 'rgba(130, 32, 38, 0.08)',
      border: 'rgba(185, 133, 58, 0.42)',
      openingBg: '#4E1818',
      openingInk: '#F5DCB0',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Yuvraj', second: 'Padmini', short: 'Y & P' },
    greeting: 'Padharo Mhare Vivah',
    family: 'The Ranawat & Shekhawat families warmly request the pleasure of your company',
    message: 'Set beneath carved sandstone balconies and candlelit courtyards, join us for a timeless Rajasthani royal celebration.',
    dateISO: '2027-02-27T18:30:00+05:30',
    dateDisplay: 'Saturday, 27 February 2027',
    timeDisplay: 'Pheras 6:30 PM · Royal Banquet 8:30 PM',
    venue: {
      name: 'Suryagarh Heritage Fort',
      address: 'Kahala Phata, Sam Road, Jaisalmer, Rajasthan 345001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaisalmer+Rajasthan'
    },
    events: [
      { name: 'Welcome Folk Evening', date: '26 Feb 2027', time: '6:00 PM', venue: 'Sandstone Ramparts', dress: 'Bandhani & Desert Neutrals', desc: 'Manganiyar folk music under the vast desert twilight sky.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaisalmer+Rajasthan' },
      { name: 'Shahi Vivah Ceremony', date: '27 Feb 2027', time: '6:30 PM', venue: 'Central Jharokha Courtyard', dress: 'Heritage Royal Attire', desc: 'Sacred ceremony lit by hundreds of brass lanterns and warm mashals.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaisalmer+Rajasthan' }
    ],
    story: [
      { year: '2023', title: 'Sunsets in Jodhpur', text: 'Met during a family heritage restoration project in the blue city.' },
      { year: '2026', title: 'A Golden Chapter', text: 'Returning to the golden sands to celebrate forever.' }
    ],
    closing: 'Padharo — your presence will add true royalty to our cherished celebration.'
  },

  /* ======================= MUSLIM WEDDING TEMPLATES ====================== */
  {
    id: '13-noor-e-nikah',
    number: '13',
    slug: 'noor-e-nikah',
    name: 'Noor-e-Nikah',
    traditionLabel: 'Elegant Muslim Nikah',
    description: 'Sculpted Islamic arch, ivory silk, deep emerald, champagne gold, and delicate floral corners.',
    categories: ['muslim', 'nikah', 'floral', 'ceremony', 'reception'],
    openingType: 'islamic-arch',
    openingLabel: 'Islamic Archway Doors',
    openingHint: 'Tap the archway to open the Nikah invite',
    layoutVariant: 'arch-portrait',
    particleType: 'gold-dust',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#F8F9F6',
      surface: '#FFFFFF',
      surfaceAlt: '#ECF1EC',
      ink: '#122921',
      muted: '#4B6359',
      accent: '#15523F',
      accent2: '#C29A4E',
      accentSoft: 'rgba(21, 82, 63, 0.08)',
      border: 'rgba(194, 154, 78, 0.36)',
      openingBg: '#0E352A',
      openingInk: '#EFE0B9',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Ashi', second: 'Atif', short: 'A & A' },
    greeting: 'Nikah Invitation',
    multilingual: {
      en: { label: 'English', greeting: 'Nikah Invitation', inviteLine: 'With the blessings of our parents and loved ones, we warmly invite you to grace the Nikah ceremony of Ashi and Atif.' },
      ur: { label: 'اردو', greeting: 'دعوتِ نکاح', inviteLine: 'والدین کی دعاؤں اور بزرگوں کی سرپرستی میں ہم آپ کو عشی اور عاطف کی تقریبِ نکاح میں شرکت کی پُر خلوص دعوت دیتے ہیں۔' }
    },
    family: 'Mrs. Farida & Mr. Nadeem Siddiqui · Mrs. Salma & Mr. Tariq Rahman',
    message: 'With gratitude, love, and the warm blessings of our families, we joyfully invite you to witness and bless the Nikah ceremony of Ashi and Atif.',
    dateISO: '2027-02-14T18:00:00+05:30',
    dateDisplay: 'Sunday, 14 February 2027',
    timeDisplay: 'Nikah 6:00 PM · Dinner Reception 7:30 PM',
    venue: {
      name: 'The Emerald Pavilion',
      address: 'Marine Drive, Ernakulam, Kochi, Kerala 682031',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marine+Drive+Kochi+Kerala'
    },
    events: [
      { name: 'Mehendi Gathering', date: '13 Feb 2027', time: '5:00 PM', venue: 'Jasmine Veranda', dress: 'Sage, Mint or Soft Gold', desc: 'An intimate evening of henna, sweet kahwa, and heartfelt conversations.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marine+Drive+Kochi' },
      { name: 'Nikah Ceremony', date: '14 Feb 2027', time: '6:00 PM', venue: 'The Emerald Pavilion', dress: 'Ivory, Emerald & Champagne', desc: 'The solemnisation of vows followed by prayers for a blessed life together.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marine+Drive+Kochi' },
      { name: 'Walima Reception', date: '15 Feb 2027', time: '7:30 PM', venue: 'Grand Ballroom, Bolgatty', dress: 'Formal Evening Elegance', desc: 'A celebratory dinner hosting family and friends in warmth and gratitude.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bolgatty+Kochi' }
    ],
    story: [
      { year: '2023', title: 'Introduced by Family', text: 'One afternoon tea turned into effortless conversation filled with laughter and shared dreams.' },
      { year: '2026', title: 'Grateful Hearts', text: 'Stepping gently into our next chapter with faith, kindness, and gratitude.' }
    ],
    closing: 'Your prayers and gracious presence will make this sacred evening truly unforgettable.',
    sacredNote: 'Optional sacred verses or Arabic calligraphy may be added exactly as approved by your family.'
  },
  {
    id: '14-moonlit-nikah',
    number: '14',
    slug: 'moonlit-nikah',
    name: 'Moonlit Nikah',
    traditionLabel: 'Contemporary Muslim Wedding',
    description: 'Midnight blue, soft silver moonlight, delicate stars, and refined geometric lattice framing.',
    categories: ['muslim', 'nikah', 'modern', 'reception'],
    openingType: 'moonlit-crescent',
    openingLabel: 'Glowing Crescent Curtain',
    openingHint: 'Tap beneath the moonlit crescent',
    layoutVariant: 'celestial-night',
    particleType: 'stars',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#0E1929',
      surface: '#15243A',
      surfaceAlt: '#1C2F49',
      ink: '#F2F4F8',
      muted: '#AAB7CA',
      accent: '#D5C39A',
      accent2: '#7D9AC2',
      accentSoft: 'rgba(213, 195, 154, 0.12)',
      border: 'rgba(213, 195, 154, 0.32)',
      openingBg: '#09111D',
      openingInk: '#E8DAC0',
      isDark: true
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Ayaan', second: 'Zoya', short: 'A & Z' },
    greeting: 'Under a Moonlit Sky',
    family: 'Mrs. Shabana & Mr. Imran Qureshi · Mrs. Naseem & Mr. Sameer Mirza',
    message: 'Beneath quiet stars and warm lantern light, we invite you to celebrate the Nikah and evening reception of Ayaan and Zoya.',
    dateISO: '2027-03-05T19:30:00+05:30',
    dateDisplay: 'Friday, 5 March 2027',
    timeDisplay: 'Nikah 7:30 PM · Dinner 8:30 PM',
    venue: {
      name: 'Starlight Courtyard',
      address: 'Jubilee Hills, Hyderabad, Telangana 500033',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad'
    },
    events: [
      { name: 'Nikah Under the Stars', date: '5 Mar 2027', time: '7:30 PM', venue: 'Moonlight Terrace', dress: 'Midnight Blue, Silver or Ivory', desc: 'A calm, intimate evening ceremony illuminated by delicate silver lights.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad' },
      { name: 'Reception Supper', date: '5 Mar 2027', time: '8:30 PM', venue: 'Glass Atrium', dress: 'Formal Evening Attire', desc: 'Candlelit dining and warm celebrations under an open sky.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad' }
    ],
    story: [
      { year: '2023', title: 'Coffee at Twilight', text: 'What began as a quick catch-up lasted until the café lights dimmed.' },
      { year: '2026', title: 'Written in the Stars', text: 'Looking forward to a lifetime illuminated by kindness and grace.' }
    ],
    closing: 'Keep us in your prayers as we begin this beautiful new chapter together.'
  },
  {
    id: '15-emerald-and-gold',
    number: '15',
    slug: 'emerald-and-gold',
    name: 'Emerald & Gold',
    traditionLabel: 'Royal Muslim Wedding',
    description: 'Opulent emerald velvet tones, geometric gilded borders, and a golden wax-seal envelope reveal.',
    categories: ['muslim', 'nikah', 'royal', 'reception'],
    openingType: 'emerald-seal',
    openingLabel: 'Golden Seal Envelope',
    openingHint: 'Tap the golden seal to open',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#0E241E',
      surface: '#143129',
      surfaceAlt: '#1A3E34',
      ink: '#F6F1E6',
      muted: '#B6C5BE',
      accent: '#D6AE60',
      accent2: '#4F8B75',
      accentSoft: 'rgba(214, 174, 96, 0.14)',
      border: 'rgba(214, 174, 96, 0.36)',
      openingBg: '#091B16',
      openingInk: '#F0D79D',
      isDark: true
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Rehan', second: 'Meher', short: 'R & M' },
    greeting: 'Royal Nikah & Walima',
    family: 'Mrs. Razia & Mr. Javed Hussain · Mrs. Tahira & Mr. Farooq Ahmed',
    message: 'With the warm blessings of both families, we request the honour of your presence at the Nikah and Walima celebrations of Rehan and Meher.',
    dateISO: '2027-03-19T19:00:00+05:30',
    dateDisplay: 'Friday, 19 March 2027',
    timeDisplay: 'Nikah 7:00 PM · Walima 21 Mar',
    venue: {
      name: 'Falaknuma Terrace Hall',
      address: 'Begumpet, Hyderabad, Telangana 500016',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Begumpet+Hyderabad'
    },
    events: [
      { name: 'Nikah Ceremony', date: '19 Mar 2027', time: '7:00 PM', venue: 'Emerald Arch Hall', dress: 'Emerald, Ivory & Gold', desc: 'A dignified family celebration honouring cherished traditions.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Begumpet+Hyderabad' },
      { name: 'Walima Banquet', date: '21 Mar 2027', time: '7:30 PM', venue: 'Royal Courtyard Ballroom', dress: 'Formal Heritage Evening', desc: 'A grand evening dinner welcoming family and honoured guests.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hyderabad' }
    ],
    story: [
      { year: '2022', title: 'Warm Conversations', text: 'Two families introduced through lifelong friends, turning quickly into kinship.' },
      { year: '2026', title: 'A Royal Union', text: 'Bringing elegance, faith, and heritage into one cherished celebration.' }
    ],
    closing: 'We look forward to welcoming you with warmth, gratitude, and heartfelt hospitality.'
  },
  {
    id: '16-noor-garden',
    number: '16',
    slug: 'noor-garden',
    name: 'Noor Garden',
    traditionLabel: 'Floral Muslim Wedding',
    description: 'Ivory, soft blush roses, jasmine greenery, and a blooming floral arch revealing the couple’s names.',
    categories: ['muslim', 'nikah', 'floral', 'engagement', 'mehendi'],
    openingType: 'floral-arch',
    openingLabel: 'Blooming Floral Arch',
    openingHint: 'Tap to bloom the garden arch',
    layoutVariant: 'garden-botanical',
    particleType: 'petals',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#FBF8F6',
      surface: '#FFFFFF',
      surfaceAlt: '#F3ECE8',
      ink: '#2E2623',
      muted: '#6D5F5A',
      accent: '#9C6262',
      accent2: '#5B7661',
      accentSoft: 'rgba(156, 98, 98, 0.08)',
      border: 'rgba(91, 118, 97, 0.28)',
      openingBg: '#F4EDE9',
      openingInk: '#3B2F2B',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Inaya', second: 'Faisal', short: 'I & F' },
    greeting: 'A Garden Celebration',
    family: 'Mrs. Amina & Mr. Irfan Shaikh cordially invite you',
    message: 'Surrounded by white jasmine, soft blush roses, and morning sunlight, come celebrate the Nikah of Inaya and Faisal.',
    dateISO: '2027-01-31T16:30:00+05:30',
    dateDisplay: 'Sunday, 31 January 2027',
    timeDisplay: 'Nikah 4:30 PM · Garden High Tea & Dinner 6:00 PM',
    venue: {
      name: 'The Conservatory Courtyard',
      address: 'Indiranagar, Bengaluru, Karnataka 560038',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru'
    },
    events: [
      { name: 'Daytime Nikah', date: '31 Jan 2027', time: '4:30 PM', venue: 'Rose Arch Lawn', dress: 'Ivory, Blush, Sage & Floral', desc: 'A gentle afternoon ceremony framed by botanical garden arches.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru' },
      { name: 'High Tea & Dinner', date: '31 Jan 2027', time: '6:00 PM', venue: 'Glass Garden House', dress: 'Garden Formal', desc: 'Artisanal tea, warm desserts, and celebratory family dining.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru' }
    ],
    story: [
      { year: '2023', title: 'Botanical Afternoon', text: 'Bonded over quiet walks, photography, and an appreciation for simple beauty.' },
      { year: '2026', title: 'In Full Bloom', text: 'Gathering everyone we love in a garden filled with light.' }
    ],
    closing: 'Your prayers and presence are the finest blossoms on our wedding day.'
  },
  {
    id: '17-royal-qubba',
    number: '17',
    slug: 'royal-qubba',
    name: 'The Royal Qubba',
    traditionLabel: 'Grand Architectural Nikah',
    description: 'Monumental dome silhouettes, ivory limestone textures, and grand ceremonial arch doors.',
    categories: ['muslim', 'nikah', 'royal', 'reception'],
    openingType: 'qubba-dome',
    openingLabel: 'Grand Dome Archway',
    openingHint: 'Tap to open the grand entrance',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#F8F4EC',
      surface: '#FFFFFF',
      surfaceAlt: '#EFE6D7',
      ink: '#24211C',
      muted: '#665D4F',
      accent: '#23424E',
      accent2: '#B8914B',
      accentSoft: 'rgba(35, 66, 78, 0.08)',
      border: 'rgba(184, 145, 75, 0.40)',
      openingBg: '#1D333B',
      openingInk: '#F1DFBA',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Hamza', second: 'Sana', short: 'H & S' },
    greeting: 'Grand Nikah Ceremony',
    family: 'Mrs. Yasmin & Mr. Khalid Mansoor · Mrs. Rubina & Mr. Anwar Khan',
    message: 'Beneath serene architectural domes and warm gilded symmetry, our families joyfully invite you to celebrate Hamza and Sana.',
    dateISO: '2027-04-03T18:45:00+05:30',
    dateDisplay: 'Saturday, 3 April 2027',
    timeDisplay: 'Nikah 6:45 PM · Grand Banquet 8:15 PM',
    venue: {
      name: 'The Sandstone Courtyard',
      address: 'Bandra West, Mumbai, Maharashtra 400050',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai'
    },
    events: [
      { name: 'Nikah under the Dome', date: '3 Apr 2027', time: '6:45 PM', venue: 'Main Qubba Hall', dress: 'Ivory, Champagne & Slate', desc: 'A dignified architectural setting for our sacred wedding vows.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai' },
      { name: 'Evening Walima', date: '4 Apr 2027', time: '7:30 PM', venue: 'Seafront Terrace', dress: 'Evening Formal', desc: 'Celebratory dinner overlooking the evening breeze.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bandra+Mumbai' }
    ],
    story: [
      { year: '2022', title: 'Shared Admiration', text: 'Two travellers who met through a shared love for heritage architecture.' },
      { year: '2026', title: 'Building Home', text: 'Stepping together through the grandest archway of our lives.' }
    ],
    closing: 'May this union be blessed with peace, mercy, and enduring companionship.'
  },
  {
    id: '18-pearl-and-petals',
    number: '18',
    slug: 'pearl-and-petals',
    name: 'Pearl & Petals',
    traditionLabel: 'Minimal Muslim Wedding',
    description: 'Lustrous pearl cream, hushed blush, fine serif typography, and a silky satin envelope opening.',
    categories: ['muslim', 'nikah', 'minimalist', 'engagement', 'modern'],
    openingType: 'satin-envelope',
    openingLabel: 'Satin Envelope Slide',
    openingHint: 'Tap to open the satin envelope',
    layoutVariant: 'minimal-center',
    particleType: 'petals',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#FCF9F6',
      surface: '#FFFFFF',
      surfaceAlt: '#F6EFEA',
      ink: '#312A27',
      muted: '#7B6F69',
      accent: '#A98A82',
      accent2: '#C5AA88',
      accentSoft: 'rgba(169, 138, 130, 0.10)',
      border: 'rgba(197, 170, 136, 0.34)',
      openingBg: '#F4EAE5',
      openingInk: '#4A3A35',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Zainab', second: 'Omar', short: 'Z & O' },
    greeting: 'Intimate Nikah',
    family: 'Hosted with love by our parents and immediate families',
    message: 'With understated grace and heartfelt sincerity, we invite our dearest family and friends to witness the Nikah of Zainab and Omar.',
    dateISO: '2027-02-21T16:00:00+05:30',
    dateDisplay: 'Sunday, 21 February 2027',
    timeDisplay: 'Nikah 4:00 PM · Intimate Dinner 6:00 PM',
    venue: {
      name: 'Pearl Atrium Salon',
      address: 'Boat Club Road, Chennai, Tamil Nadu 600028',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Boat+Club+Road+Chennai'
    },
    events: [
      { name: 'Intimate Nikah', date: '21 Feb 2027', time: '4:00 PM', venue: 'White Pearl Salon', dress: 'Cream, Pearl, Blush or Taupe', desc: 'A hushed, heartfelt gathering filled with blessings and quiet elegance.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Boat+Club+Road+Chennai' },
      { name: 'Family Supper', date: '21 Feb 2027', time: '6:00 PM', venue: 'Terrace Dining Room', dress: 'Soft Minimal Formal', desc: 'A warm candlelit dinner with cherished company.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chennai' }
    ],
    story: [
      { year: '2024', title: 'Quiet Understanding', text: 'From the very first conversation, life felt calmer and brighter.' },
      { year: '2026', title: 'Simple & Sincere', text: 'Keeping our wedding intimate, meaningful, and filled with prayer.' }
    ],
    closing: 'With gratitude for your love, prayers, and presence.'
  },
  {
    id: '19-mehfil-e-ishq',
    number: '19',
    slug: 'mehfil-e-ishq',
    name: 'Mehfil-e-Ishq',
    traditionLabel: 'Muslim Wedding Celebration',
    description: 'Deep burgundy, warm lantern light, poetic geometry, and glowing hanging lanterns illuminating sequentially.',
    categories: ['muslim', 'nikah', 'mehendi', 'reception', 'royal'],
    openingType: 'lantern-glow',
    openingLabel: 'Glowing Lantern Sequence',
    openingHint: 'Tap to light the celebration lanterns',
    layoutVariant: 'gallery-dark',
    particleType: 'gold-dust',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#230D14',
      surface: '#2E131C',
      surfaceAlt: '#391924',
      ink: '#F8EFEA',
      muted: '#CBB1B4',
      accent: '#DFB164',
      accent2: '#A8485C',
      accentSoft: 'rgba(223, 177, 100, 0.14)',
      border: 'rgba(223, 177, 100, 0.34)',
      openingBg: '#17080D',
      openingInk: '#F4D89D',
      isDark: true
    },
    fonts: { display: 'Playfair Display', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Armaan', second: 'Hina', short: 'A & H' },
    greeting: 'Mehfil-e-Ishq',
    family: 'Mrs. Nasreen & Mr. Sikandar Mirza warmly invite you',
    message: 'An enchanting evening of glowing lanterns, soulful music, henna artistry, and heartfelt togetherness celebrating Armaan and Hina.',
    dateISO: '2027-03-12T19:30:00+05:30',
    dateDisplay: 'Friday, 12 March 2027',
    timeDisplay: 'Dholki & Qawwali Evening 7:30 PM',
    venue: {
      name: 'Nizam Courtyard',
      address: 'Old Heritage Quarter, Lucknow, Uttar Pradesh 226003',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lucknow+Uttar+Pradesh'
    },
    events: [
      { name: 'Mehendi & Dholki Night', date: '12 Mar 2027', time: '7:30 PM', venue: 'Lantern Courtyard', dress: 'Burgundy, Plum & Gold', desc: 'A poetic evening of live acoustic ghazals, henna, and warm chai.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lucknow+Uttar+Pradesh' },
      { name: 'Nikah & Dinner', date: '13 Mar 2027', time: '7:00 PM', venue: 'Grand Archway', dress: 'Traditional Heritage', desc: 'Formal vows followed by an Awadhi celebratory feast.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lucknow+Uttar+Pradesh' }
    ],
    story: [
      { year: '2023', title: 'Poetry & Rain', text: 'Bonded over classic Urdu couplets and late-night conversations about music.' },
      { year: '2026', title: 'A Lantern-Lit Celebration', text: 'Inviting our dearest friends to celebrate love with warmth and grace.' }
    ],
    closing: 'May your footsteps bring light and blessing to our celebration.'
  },
  {
    id: '20-crescent-courtyard',
    number: '20',
    slug: 'crescent-courtyard',
    name: 'The Crescent Courtyard',
    traditionLabel: 'Muslim Courtyard Wedding',
    description: 'Soft ivory and deep pine green courtyard doors opening beneath a luminous crescent glow.',
    categories: ['muslim', 'nikah', 'ceremony', 'minimalist'],
    openingType: 'courtyard-doors',
    openingLabel: 'Moonlit Courtyard Doors',
    openingHint: 'Tap to open the courtyard doors',
    layoutVariant: 'arch-portrait',
    particleType: 'stars',
    soundscape: 'muslim',
    photo: 'assets/images/couple-muslim.png',
    palette: {
      bg: '#F4F6F3',
      surface: '#FFFFFF',
      surfaceAlt: '#E6ECE6',
      ink: '#162922',
      muted: '#4C645A',
      accent: '#235141',
      accent2: '#C3A265',
      accentSoft: 'rgba(35, 81, 65, 0.08)',
      border: 'rgba(35, 81, 65, 0.25)',
      openingBg: '#112A22',
      openingInk: '#EFE0BD',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Yusuf', second: 'Maryam', short: 'Y & M' },
    greeting: 'Welcome to Our Nikah',
    family: 'Invited with warm prayers by the Ashraf and Hakim families',
    message: 'Beneath serene twilight skies and carved courtyard arches, we invite you to share in the joy of Yusuf and Maryam’s Nikah.',
    dateISO: '2027-04-17T18:30:00+05:30',
    dateDisplay: 'Saturday, 17 April 2027',
    timeDisplay: 'Nikah 6:30 PM · Family Dinner 8:00 PM',
    venue: {
      name: 'The Cedar Courtyard',
      address: 'Kozhikode Beach Road, Kerala 673001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kozhikode+Beach+Road+Kerala'
    },
    events: [
      { name: 'Evening Nikah', date: '17 Apr 2027', time: '6:30 PM', venue: 'Crescent Courtyard', dress: 'Ivory, Deep Green or Gold', desc: 'A calm family ceremony by lantern light as the evening breeze arrives.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kozhikode+Kerala' },
      { name: 'Malabar Wedding Feast', date: '17 Apr 2027', time: '8:00 PM', venue: 'Veranda Hall', dress: 'Traditional Attire', desc: 'Warm Malabar hospitality and traditional delicacies shared with family.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kozhikode+Kerala' }
    ],
    story: [
      { year: '2023', title: 'By the Coast', text: 'Met during a weekend family gathering in Kozhikode overlooking the sea.' },
      { year: '2026', title: 'Peaceful Beginnings', text: 'Stepping forward hand in hand, grateful for every prayer along the way.' }
    ],
    closing: 'With love and sincere prayers, we look forward to celebrating with you.'
  },

  /* ======================== SIKH WEDDING TEMPLATES ======================= */
  {
    id: '21-phulkari-celebration',
    number: '21',
    slug: 'phulkari-celebration',
    name: 'Phulkari Celebration',
    traditionLabel: 'Sikh Anand Karaj',
    description: 'Vibrant Punjabi Phulkari geometric embroidery, rose, saffron, and an unfolding floral textile curtain.',
    categories: ['sikh', 'north-indian', 'floral', 'mehendi', 'ceremony'],
    openingType: 'phulkari-curtain',
    openingLabel: 'Phulkari Curtain Reveal',
    openingHint: 'Tap to unfold the Phulkari drape',
    layoutVariant: 'festive-cards',
    particleType: 'petals',
    soundscape: 'sikh',
    photo: 'assets/images/couple-sikh.png',
    palette: {
      bg: '#FDF7F1',
      surface: '#FFFFFF',
      surfaceAlt: '#F8E6DE',
      ink: '#3A1722',
      muted: '#734B54',
      accent: '#B63354',
      accent2: '#D48A28',
      accentSoft: 'rgba(182, 51, 84, 0.09)',
      border: 'rgba(212, 138, 40, 0.36)',
      openingBg: '#7E1E3B',
      openingInk: '#FCE4B3',
      isDark: false
    },
    fonts: { display: 'Playfair Display', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Simran', second: 'Kabir', short: 'S & K' },
    greeting: 'Anand Karaj',
    multilingual: {
      en: { label: 'English', greeting: 'Anand Karaj', inviteLine: 'With the blessings of Waheguru and our families, we joyfully invite you to celebrate the Anand Karaj of Simran and Kabir.' },
      pa: { label: 'ਪੰਜਾਬੀ', greeting: 'ਅਨੰਦ ਕਾਰਜ', inviteLine: 'ਵਾਹਿਗੁਰੂ ਜੀ ਦੀ ਕਿਰਪਾ ਅਤੇ ਪਰਿਵਾਰਾਂ ਦੇ ਆਸ਼ੀਰਵਾਦ ਨਾਲ ਸਿਮਰਨ ਅਤੇ ਕਬੀਰ ਦੇ ਅਨੰਦ ਕਾਰਜ ਵਿੱਚ ਆਪ ਜੀ ਨੂੰ ਸਾਦਰ ਸੱਦਾ ਹੈ।' }
    },
    family: 'Mrs. Harpreet & Mr. Gurpreet Singh Gill · Mrs. Navneet & Mr. Kuldeep Singh Bedi',
    message: 'Woven with joyful Punjabi hospitality, vivid embroidery, and sacred morning melodies, come bless the Anand Karaj of Simran and Kabir.',
    dateISO: '2027-02-13T09:30:00+05:30',
    dateDisplay: 'Saturday, 13 February 2027',
    timeDisplay: 'Milni 9:00 AM · Anand Karaj 10:30 AM · Langar 12:30 PM',
    venue: {
      name: 'Sector 8 Heritage Gurudwara & Gardens',
      address: 'Chandigarh, Punjab 160009',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+8+Chandigarh'
    },
    events: [
      { name: 'Jaggo & Mehendi', date: '12 Feb 2027', time: '6:30 PM', venue: 'The Courtyard House', dress: 'Phulkari Brights & Festive Silk', desc: 'A vibrant night of folk songs, henna, and joyous family energy.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chandigarh' },
      { name: 'Anand Karaj', date: '13 Feb 2027', time: '10:30 AM', venue: 'Main Darbar Sahib Hall', dress: 'Modest Traditional Pastels (head covered)', desc: 'Sacred four laavan vows recited in peaceful morning harmony.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+8+Chandigarh' },
      { name: 'Guru Ka Langar & Celebration Lunch', date: '13 Feb 2027', time: '12:30 PM', venue: 'Langar Courtyard', dress: 'Traditional Attire', desc: 'A warm communal meal celebrating togetherness and gratitude.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chandigarh' }
    ],
    story: [
      { year: '2022', title: 'Punjabi Folk Night', text: 'Met during a lively college reunion in Chandigarh and bonded instantly.' },
      { year: '2026', title: 'Four Sacred Rounds', text: 'Grateful to begin our life together surrounded by family blessings.' }
    ],
    closing: 'With overflowing warmth and gratitude, we eagerly await your joyous presence.'
  },
  {
    id: '22-punjab-royale',
    number: '22',
    slug: 'punjab-royale',
    name: 'Punjab Royale',
    traditionLabel: 'Royal Sikh Wedding',
    description: 'Deep wine crimson, cream, antique gold arches, and a regal Punjabi palace archway reveal.',
    categories: ['sikh', 'north-indian', 'royal', 'reception', 'ceremony'],
    openingType: 'punjabi-arch',
    openingLabel: 'Royal Punjabi Arch',
    openingHint: 'Tap to open the royal arch',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'sikh',
    photo: 'assets/images/couple-sikh.png',
    palette: {
      bg: '#FAF5EC',
      surface: '#FFFFFF',
      surfaceAlt: '#F2E7D8',
      ink: '#311319',
      muted: '#6E4950',
      accent: '#7D1B2D',
      accent2: '#BC9044',
      accentSoft: 'rgba(125, 27, 45, 0.08)',
      border: 'rgba(188, 144, 68, 0.42)',
      openingBg: '#46101B',
      openingInk: '#F4DFB4',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Arjunvir', second: 'Mehar Kaur', short: 'A & M' },
    greeting: 'Shahi Anand Karaj',
    family: 'The Sandhu & Dhillon families cordially invite you',
    message: 'An heirloom celebration uniting timeless Punjabi grace, heartfelt prayers, and regal hospitality.',
    dateISO: '2027-03-07T10:30:00+05:30',
    dateDisplay: 'Sunday, 7 March 2027',
    timeDisplay: 'Anand Karaj 10:30 AM · Reception 8:00 PM',
    venue: {
      name: 'Amritsar Heritage Pavilion',
      address: 'Mall Road, Amritsar, Punjab 143001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mall+Road+Amritsar+Punjab'
    },
    events: [
      { name: 'Anand Karaj Ceremony', date: '7 Mar 2027', time: '10:30 AM', venue: 'Main Hall', dress: 'Ivory, Blush & Champagne Silk', desc: 'A dignified morning ceremony filled with devotional kirtan.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab' },
      { name: 'Grand Evening Reception', date: '7 Mar 2027', time: '8:00 PM', venue: 'Heritage Ballroom', dress: 'Royal Evening Formal', desc: 'Dinner, live music, and joyful family celebrations.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab' }
    ],
    story: [
      { year: '2023', title: 'Golden Morning', text: 'Two families sharing morning prayers and discovering a timeless bond.' },
      { year: '2026', title: 'Together Always', text: 'Welcoming our loved ones to celebrate in grand tradition.' }
    ],
    closing: 'Your blessings are our greatest treasure as we embark on this new journey.'
  },

  /* ===================== CHRISTIAN WEDDING TEMPLATES ===================== */
  {
    id: '23-chapel-of-love',
    number: '23',
    slug: 'chapel-of-love',
    name: 'Chapel of Love',
    traditionLabel: 'Christian Wedding',
    description: 'Ivory chapel doors, white garden roses, champagne gold, and serene timeless romance.',
    categories: ['christian', 'floral', 'minimalist', 'ceremony', 'reception'],
    openingType: 'chapel-doors',
    openingLabel: 'Ivory Chapel Doors',
    openingHint: 'Tap to open the chapel doors',
    layoutVariant: 'minimal-center',
    particleType: 'petals',
    soundscape: 'christian',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#FBFBF8',
      surface: '#FFFFFF',
      surfaceAlt: '#F2F0E9',
      ink: '#292924',
      muted: '#69685D',
      accent: '#9E8556',
      accent2: '#6B7C6C',
      accentSoft: 'rgba(158, 133, 86, 0.09)',
      border: 'rgba(158, 133, 86, 0.30)',
      openingBg: '#EDE8DC',
      openingInk: '#3E372B',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Claire', second: 'Daniel', short: 'C & D' },
    greeting: 'Together with Their Families',
    family: 'Mr. & Mrs. Thomas Mathew · Mr. & Mrs. Joseph Fernandez',
    message: 'With joyful hearts and gratitude for every blessing, we invite you to celebrate the Holy Matrimony of Claire and Daniel.',
    dateISO: '2027-01-23T15:30:00+05:30',
    dateDisplay: 'Saturday, 23 January 2027',
    timeDisplay: 'Nuptial Mass 3:30 PM · Reception 6:30 PM',
    venue: {
      name: 'St. Francis Heritage Chapel',
      address: 'Fort Kochi, Kerala 682001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala'
    },
    events: [
      { name: 'Holy Matrimony', date: '23 Jan 2027', time: '3:30 PM', venue: 'St. Francis Chapel', dress: 'Ivory, Champagne & Classic Formal', desc: 'Exchange of vows accompanied by choir and soft string quartet.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala' },
      { name: 'Courtyard Reception', date: '23 Jan 2027', time: '6:30 PM', venue: 'Brunton Lawn', dress: 'Evening Black Tie / Formal', desc: 'Candlelit dinner, heartfelt toasts, and first dance under warm lights.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala' }
    ],
    story: [
      { year: '2021', title: 'Choir Rehearsal', text: 'First met in December preparing for candlelight carols.' },
      { year: '2026', title: 'Forever Vows', text: 'Returning to a quiet white chapel to say “I do”.' }
    ],
    closing: 'With love and faith, we look forward to sharing this sacred day with you.'
  },
  {
    id: '24-sacred-vows',
    number: '24',
    slug: 'sacred-vows',
    name: 'Sacred Vows',
    traditionLabel: 'Traditional Christian Wedding',
    description: 'Church rose-window stained glass radiating warm jewel-toned light across timeless typography.',
    categories: ['christian', 'royal', 'ceremony', 'reception'],
    openingType: 'stained-glass',
    openingLabel: 'Stained-Glass Light Reveal',
    openingHint: 'Tap to illuminate the rose window',
    layoutVariant: 'arch-portrait',
    particleType: 'gold-dust',
    soundscape: 'christian',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#F9F7F3',
      surface: '#FFFFFF',
      surfaceAlt: '#ECE7DD',
      ink: '#1E2430',
      muted: '#596170',
      accent: '#2D4063',
      accent2: '#B8914A',
      accentSoft: 'rgba(45, 64, 99, 0.08)',
      border: 'rgba(184, 145, 74, 0.34)',
      openingBg: '#161D2A',
      openingInk: '#F0DCB3',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Hannah', second: 'David', short: 'H & D' },
    greeting: 'Sacred Vows',
    family: 'Invited warmly by the George and D’Souza families',
    message: 'Request the pleasure of your company as Hannah and David pledge their lives together in faith, hope, and enduring love.',
    dateISO: '2027-02-06T16:00:00+05:30',
    dateDisplay: 'Saturday, 6 February 2027',
    timeDisplay: 'Ceremony 4:00 PM · Reception Banquet 7:00 PM',
    venue: {
      name: 'Cathedral Heritage Hall',
      address: 'Residency Road, Bengaluru, Karnataka 560025',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Residency+Road+Bengaluru'
    },
    events: [
      { name: 'Wedding Ceremony', date: '6 Feb 2027', time: '4:00 PM', venue: 'Main Sanctuary', dress: 'Classic Formal', desc: 'A traditional service illuminated by soft stained-glass afternoon light.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Residency+Road+Bengaluru' },
      { name: 'Evening Banquet', date: '6 Feb 2027', time: '7:00 PM', venue: 'Veranda Hall', dress: 'Evening Formal', desc: 'Dinner, music, cake cutting, and joyful dancing.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bengaluru' }
    ],
    story: [
      { year: '2022', title: 'Sunday Coffee', text: 'A brief hello after morning service turned into lifelong companionship.' },
      { year: '2026', title: 'Grace & Gratitude', text: 'Celebrating love grounded in faith and family.' }
    ],
    closing: 'We thank you for walking alongside us and sharing in our joy.'
  },
  {
    id: '25-garden-of-grace',
    number: '25',
    slug: 'garden-of-grace',
    name: 'Garden of Grace',
    traditionLabel: 'Outdoor Christian Wedding',
    description: 'Lush muted sage, white botanical florals, and wrought-iron garden gates opening to daylight.',
    categories: ['christian', 'floral', 'minimalist', 'engagement', 'modern'],
    openingType: 'garden-gates',
    openingLabel: 'Wrought-Iron Garden Gates',
    openingHint: 'Tap to open the garden gates',
    layoutVariant: 'garden-botanical',
    particleType: 'petals',
    soundscape: 'christian',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#F6F8F5',
      surface: '#FFFFFF',
      surfaceAlt: '#E9EFE7',
      ink: '#212F26',
      muted: '#536759',
      accent: '#4A6E56',
      accent2: '#B59E70',
      accentSoft: 'rgba(74, 110, 86, 0.09)',
      border: 'rgba(74, 110, 86, 0.25)',
      openingBg: '#DCE5DA',
      openingInk: '#203326',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Sarah', second: 'Jonathan', short: 'S & J' },
    greeting: 'Love Grows Here',
    family: 'Together with our parents, brothers, and sisters',
    message: 'Beneath swaying eucalyptus boughs, soft sage ribbons, and open skies, come share our outdoor vow exchange and garden dinner.',
    dateISO: '2027-04-24T17:00:00+05:30',
    dateDisplay: 'Saturday, 24 April 2027',
    timeDisplay: 'Garden Vows 5:00 PM · Long-Table Dinner 6:30 PM',
    venue: {
      name: 'The Botanical Terrace',
      address: 'Assagao, North Goa 403507',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Assagao+Goa'
    },
    events: [
      { name: 'Outdoor Vows', date: '24 Apr 2027', time: '5:00 PM', venue: 'Olive Grove Lawn', dress: 'Sage, Linen, Ivory & Garden Pastels', desc: 'An intimate sunset ceremony framed by lush greenery and white roses.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Assagao+Goa' },
      { name: 'Long-Table Supper', date: '24 Apr 2027', time: '6:30 PM', venue: 'Fairy Light Orchard', dress: 'Relaxed Formal', desc: 'Family-style coastal dinner, acoustic guitar, and warm laughter.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Assagao+Goa' }
    ],
    story: [
      { year: '2022', title: 'Goa Monsoon Drive', text: 'Fell in love with quiet villages, greenery, and slow Sunday mornings.' },
      { year: '2026', title: 'A Garden Promise', text: 'Inviting our closest circle to celebrate beneath the trees.' }
    ],
    closing: 'Thank you for bringing love, grace, and laughter to our celebration.'
  },

  /* ================ MODERN & MULTICULTURAL WEDDING TEMPLATES ============== */
  {
    id: '26-velvet-envelope',
    number: '26',
    slug: 'velvet-envelope',
    name: 'The Velvet Envelope',
    traditionLabel: 'Luxury Modern Wedding',
    description: 'Deep burgundy satin envelope with a gleaming champagne wax seal that breaks open on tap.',
    categories: ['modern', 'royal', 'minimalist', 'engagement', 'reception'],
    openingType: 'velvet-wax-seal',
    openingLabel: 'Wax Seal Velvet Envelope',
    openingHint: 'Tap the wax seal to break & open',
    layoutVariant: 'minimal-center',
    particleType: 'gold-dust',
    soundscape: 'modern',
    photo: 'assets/images/hero-stationery.png',
    palette: {
      bg: '#FBF7F2',
      surface: '#FFFFFF',
      surfaceAlt: '#F2E9E1',
      ink: '#2E181B',
      muted: '#6D5456',
      accent: '#631D28',
      accent2: '#C29D63',
      accentSoft: 'rgba(99, 29, 40, 0.08)',
      border: 'rgba(194, 157, 99, 0.36)',
      openingBg: '#3D1017',
      openingInk: '#F4DFB8',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Maya', second: 'Aravind', short: 'M & A' },
    greeting: 'You Are Cordially Invited',
    family: 'Together with their families',
    message: 'Sealed with warmth and timeless minimalism, we invite you to celebrate an intimate evening marking the beginning of our forever.',
    dateISO: '2027-02-14T19:00:00+05:30',
    dateDisplay: 'Sunday, 14 February 2027',
    timeDisplay: 'Cocktails 6:30 PM · Ceremony & Dinner 7:30 PM',
    venue: {
      name: 'The Atelier Penthouse',
      address: 'Worli Sea Face, Mumbai, Maharashtra 400018',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Worli+Sea+Face+Mumbai'
    },
    events: [
      { name: 'Welcome Evening', date: '14 Feb 2027', time: '6:30 PM', venue: 'Velvet Lounge', dress: 'Black Tie / Burgundy & Champagne', desc: 'Artisanal drinks, vinyl jazz, and warm welcomes.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Worli+Mumbai' },
      { name: 'Vows & Candlelit Dinner', date: '14 Feb 2027', time: '7:30 PM', venue: 'Sky Terrace', dress: 'Formal Evening', desc: 'An intimate ceremony followed by a five-course tasting dinner.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Worli+Mumbai' }
    ],
    story: [
      { year: '2023', title: 'Late-Night Espresso', text: 'Met at a design lecture and ended up talking until midnight.' },
      { year: '2026', title: 'Sealed Forever', text: 'Crafting an evening that feels effortless, warm, and deeply personal.' }
    ],
    closing: 'We cannot wait to raise a glass and celebrate together.'
  },
  {
    id: '27-the-love-story',
    number: '27',
    slug: 'the-love-story',
    name: 'The Love Story',
    traditionLabel: 'Romantic Storytelling Invitation',
    description: 'An illustrated hardcover book that opens smoothly to unveil chapters of the couple’s journey.',
    categories: ['modern', 'minimalist', 'engagement', 'floral'],
    openingType: 'storybook-open',
    openingLabel: 'Hardcover Storybook',
    openingHint: 'Tap the book cover to open our story',
    layoutVariant: 'storybook',
    particleType: 'petals',
    soundscape: 'modern',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#FBF8F3',
      surface: '#FFFFFF',
      surfaceAlt: '#F3ECE2',
      ink: '#2C241E',
      muted: '#6D6055',
      accent: '#8C624A',
      accent2: '#B89B74',
      accentSoft: 'rgba(140, 98, 74, 0.09)',
      border: 'rgba(140, 98, 74, 0.28)',
      openingBg: '#EFE5D6',
      openingInk: '#3D2E24',
      isDark: false
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Neha', second: 'Kabir', short: 'N & K' },
    greeting: 'Chapter One · Forever',
    family: 'Written with love alongside our families and closest friends',
    message: 'Every great love deserves a story worth keeping. Turn the page with us as we begin our favourite chapter yet.',
    dateISO: '2027-03-27T17:30:00+05:30',
    dateDisplay: 'Saturday, 27 March 2027',
    timeDisplay: 'Ceremony 5:30 PM · Celebration 7:30 PM',
    venue: {
      name: 'The Courtyard Library',
      address: 'Colaba, Mumbai, Maharashtra 400001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Colaba+Mumbai'
    },
    events: [
      { name: 'Ring & Vow Exchange', date: '27 Mar 2027', time: '5:30 PM', venue: 'Reading Terrace', dress: 'Warm Earth Tones & Ivory', desc: 'A personal ceremony written in our own words.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Colaba+Mumbai' },
      { name: 'Dinner & Toasts', date: '27 Mar 2027', time: '7:30 PM', venue: 'Atrium Hall', dress: 'Cocktail Formal', desc: 'Storytelling, photographs, and dinner beneath warm pendant lights.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Colaba+Mumbai' }
    ],
    story: [
      { year: '2021', title: 'Chapter 1: Hello', text: 'Met on a rainy Sunday train from Pune to Mumbai with one spare paperback.' },
      { year: '2023', title: 'Chapter 2: Home', text: 'Adopted a rescued golden retriever and filled a tiny apartment with plants.' },
      { year: '2026', title: 'Chapter 3: Yes', text: 'A handwritten letter tucked inside the very first book we shared.' }
    ],
    closing: 'Thank you for being a cherished page in our story.'
  },
  {
    id: '28-wedding-newspaper',
    number: '28',
    slug: 'wedding-newspaper',
    name: 'The Wedding Newspaper',
    traditionLabel: 'Editorial Modern Wedding',
    description: 'High-fashion broadsheet layout that unfolds crisp and dramatic into a magazine-worthy edition.',
    categories: ['modern', 'minimalist', 'engagement', 'reception'],
    openingType: 'newspaper-fold',
    openingLabel: 'Unfolding Editorial Edition',
    openingHint: 'Tap to unfold the wedding edition',
    layoutVariant: 'newspaper',
    particleType: 'none',
    soundscape: 'modern',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#F4F1EA',
      surface: '#FCFBF7',
      surfaceAlt: '#EAE5DA',
      ink: '#1A1917',
      muted: '#57534C',
      accent: '#1A1917',
      accent2: '#8B6F47',
      accentSoft: 'rgba(26, 25, 23, 0.06)',
      border: 'rgba(26, 25, 23, 0.25)',
      openingBg: '#ECE7DC',
      openingInk: '#1A1917',
      isDark: false
    },
    fonts: { display: 'Playfair Display', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Tanya', second: 'Arjun', short: 'T & A' },
    greeting: 'THE WEDDING TIMES · SPECIAL EDITION',
    family: 'Published proudly by the Khanna & Menon families',
    message: 'Extra, extra! After five wonderful years, two cities, and countless cups of coffee, Tanya and Arjun are officially tying the knot.',
    dateISO: '2027-04-18T18:00:00+05:30',
    dateDisplay: 'Sunday, 18 April 2027',
    timeDisplay: 'Vol. I · Issue 01 · Sunset Reception 6:00 PM',
    venue: {
      name: 'The Printworks Loft',
      address: 'Kala Ghoda, Mumbai, Maharashtra 400001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kala+Ghoda+Mumbai'
    },
    events: [
      { name: 'Welcome Press Hour', date: '18 Apr 2027', time: '6:00 PM', venue: 'Gallery Wing', dress: 'Chic Editorial Black & Ivory', desc: 'Espresso martinis, polaroid guestbooks, and string covers.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kala+Ghoda+Mumbai' },
      { name: 'Main Event & Afterparty', date: '18 Apr 2027', time: '7:30 PM', venue: 'Main Atrium', dress: 'Monochrome Glam', desc: 'Vows, champagne tower, dinner, and dancing into the night.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kala+Ghoda+Mumbai' }
    ],
    story: [
      { year: '2022', title: 'Headline News: First Date', text: 'Neither checked their phone once during a four-hour dinner.' },
      { year: '2026', title: 'Breaking Story: Engaged', text: 'A quiet Saturday proposal followed by loud phone calls to both families.' }
    ],
    closing: 'Save this edition — the best issue starts with you there.'
  },
  {
    id: '29-celestial-wedding',
    number: '29',
    slug: 'celestial-wedding',
    name: 'The Celestial Wedding',
    traditionLabel: 'Dreamy Modern Wedding',
    description: 'Starry midnight indigo, blush nebula accents, shimmering constellations, and champagne light.',
    categories: ['modern', 'reception', 'engagement', 'royal'],
    openingType: 'celestial-sky',
    openingLabel: 'Constellation Sky Reveal',
    openingHint: 'Tap to awaken the night sky',
    layoutVariant: 'celestial-night',
    particleType: 'stars',
    soundscape: 'modern',
    photo: 'assets/images/couple-modern.png',
    palette: {
      bg: '#111629',
      surface: '#19203A',
      surfaceAlt: '#222B4C',
      ink: '#F4F0F2',
      muted: '#B5B4C7',
      accent: '#E2C38E',
      accent2: '#D9A7B0',
      accentSoft: 'rgba(226, 195, 142, 0.13)',
      border: 'rgba(226, 195, 142, 0.30)',
      openingBg: '#090D1A',
      openingInk: '#F0DFBA',
      isDark: true
    },
    fonts: { display: 'Cormorant Garamond', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Diya', second: 'Neil', short: 'D & N' },
    greeting: 'Written in the Stars',
    family: 'Together with our loving families',
    message: 'Beneath constellations, candlelit clouds, and soft champagne light, join us for a dreamy evening celebrating Diya and Neil.',
    dateISO: '2027-03-20T19:30:00+05:30',
    dateDisplay: 'Saturday, 20 March 2027',
    timeDisplay: 'Starlight Vows 7:30 PM · Dinner 8:30 PM',
    venue: {
      name: 'Observatory Rooftop Lawn',
      address: 'Coorg Hills, Karnataka 571201',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Coorg+Karnataka'
    },
    events: [
      { name: 'Twilight Ceremony', date: '20 Mar 2027', time: '7:30 PM', venue: 'Ridge Terrace', dress: 'Midnight, Blush & Metallic Gold', desc: 'Exchanging promises under clear mountain stars.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Coorg+Karnataka' },
      { name: 'Celestial Dinner', date: '20 Mar 2027', time: '8:30 PM', venue: 'Glass Conservatory', dress: 'Evening Dreamy Formal', desc: 'Candlelit dining, stargazing telescopes, and midnight desserts.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Coorg+Karnataka' }
    ],
    story: [
      { year: '2023', title: 'Perseid Meteor Shower', text: 'Shared blankets, thermos cocoa, and made wishes that all came true.' },
      { year: '2026', title: 'Our Constellation', text: 'Ready to orbit life together forever.' }
    ],
    closing: 'Of all the stars in the sky, we are happiest to share this night with you.'
  },
  {
    id: '30-grand-celebration',
    number: '30',
    slug: 'grand-celebration',
    name: 'The Grand Celebration',
    traditionLabel: 'Multi-Event Wedding',
    description: 'Flagship multi-day invitation suite crafted for fusion, grand destination, and multi-ceremony weddings.',
    categories: ['modern', 'royal', 'hindu', 'muslim', 'sikh', 'christian', 'mehendi', 'haldi', 'nikah', 'ceremony', 'reception'],
    openingType: 'grand-gate',
    openingLabel: 'Grand Ceremonial Gate',
    openingHint: 'Tap to open the celebration gates',
    layoutVariant: 'royal-framed',
    particleType: 'gold-dust',
    soundscape: 'modern',
    photo: 'assets/images/couple-sikh.png',
    palette: {
      bg: '#FBF7F0',
      surface: '#FFFFFF',
      surfaceAlt: '#F2EAE0',
      ink: '#241C16',
      muted: '#695C50',
      accent: '#8E6B32',
      accent2: '#4A2429',
      accentSoft: 'rgba(142, 107, 50, 0.10)',
      border: 'rgba(142, 107, 50, 0.36)',
      openingBg: '#1E1916',
      openingInk: '#F3DFB4',
      isDark: false
    },
    fonts: { display: 'Cinzel', script: 'Pinyon Script', body: 'Plus Jakarta Sans' },
    couple: { first: 'Riya', second: 'Zaid', short: 'R & Z' },
    greeting: 'Three Days of Love & Tradition',
    family: 'Hosted with love by both families — celebrating every tradition we cherish',
    message: 'One unforgettable destination weekend thoughtfully tailored to honour every family tradition, ceremony, and joyful gathering under a single personalised link.',
    dateISO: '2027-02-26T18:00:00+05:30',
    dateDisplay: '26 – 28 February 2027',
    timeDisplay: 'Multi-Event Weekend · Full Schedule Inside',
    venue: {
      name: 'Taj Heritage Estate',
      address: 'Alibaug Coast, Maharashtra 402201',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug+Maharashtra'
    },
    events: [
      { name: 'Haldi & Coastal Welcome', date: '26 Feb 2027', time: '11:00 AM', venue: 'Poolside Courtyard', dress: 'Ivory & Sunlit Yellow', desc: 'Sunlit morning greetings, turmeric blessings, and fresh coconuts.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug' },
      { name: 'Mehendi & Sangeet Soirée', date: '26 Feb 2027', time: '7:00 PM', venue: 'Banyan Lawn', dress: 'Jewel Tones & Festive Glam', desc: 'Henna artists, live fusion band, and unforgettable family performances.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug' },
      { name: 'Ceremony of Union', date: '27 Feb 2027', time: '5:30 PM', venue: 'Sea-View Mandap & Arch', dress: 'Heritage Ivory, Rose & Gold', desc: 'Customised ceremony sections tailored solely to your couple’s traditions.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug' },
      { name: 'Grand Finale Reception', date: '28 Feb 2027', time: '8:00 PM', venue: 'Grand Ballroom', dress: 'Black Tie / Couture Formal', desc: 'Champagne toasts, multi-course dinner, and celebratory dancing.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug' }
    ],
    story: [
      { year: '2021', title: 'Two Worlds, One Rhythm', text: 'Met during a design residency in Mumbai and discovered how seamlessly our traditions complemented each other.' },
      { year: '2024', title: 'Blending Families', text: 'From Eid biryanis to Diwali diyas, every festival grew twice as joyful.' },
      { year: '2026', title: 'One Grand Weekend', text: 'Bringing every ceremony, map, dress code, and memory together in one link.' }
    ],
    closing: 'One weekend, two families, countless memories — thank you for celebrating with us.'
  }
];
