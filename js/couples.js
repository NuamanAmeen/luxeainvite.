/* ==========================================================================
   LUXEA — SAMPLE INDIVIDUAL COUPLE INVITATION URLS
   Demonstrates how clean per-couple links work:
     luxeainvite.com/ashi-and-atif
     luxeainvite.com/rahul-and-priya
     luxeainvite.com/ayaan-and-zoya
   To add a new customer wedding, simply append an object here referencing
   any master template ID — zero rebuilding required.
   ========================================================================== */

window.LUXEA_COUPLES = {
  'ashi-and-atif': {
    templateId: '13-noor-e-nikah',
    couple: { first: 'Ashi', second: 'Atif', short: 'A & A' },
    rsvpMessage: 'Hello, I received the wedding invitation of Ashi and Atif. I am happy to confirm my attendance.',
    dateISO: '2027-02-14T18:00:00+05:30',
    dateDisplay: 'Sunday, 14 February 2027',
    timeDisplay: 'Nikah 6:00 PM · Walima Dinner 7:30 PM',
    family: 'Mrs. Farida & Mr. Nadeem Siddiqui · Mrs. Salma & Mr. Tariq Rahman',
    message: 'With the warm blessings of our parents and loved ones, we joyfully invite you to grace the Nikah ceremony of Ashi and Atif.',
    gallery: [
      { src: 'assets/images/couple-muslim.png', caption: 'Twilight Archway Portrait' },
      { src: 'assets/images/hero-stationery.png', caption: 'Invitation Stationery Suite' },
      { src: 'assets/images/couple-modern.png', caption: 'Evening Garden Stroll' }
    ]
  },
  'rahul-and-priya': {
    templateId: '01-rajmahal-royale',
    couple: { first: 'Rahul', second: 'Priya', short: 'R & P' },
    rsvpMessage: 'Hello, I received the wedding invitation of Rahul and Priya. I am delighted to confirm my attendance.',
    dateISO: '2027-02-18T19:00:00+05:30',
    dateDisplay: 'Thursday, 18 February 2027',
    timeDisplay: 'Baraat 5:30 PM · Muhurat 7:15 PM · Reception 8:30 PM',
    family: 'Mrs. Sunita & Mr. Ramesh Malhotra · Mrs. Rekha & Mr. Suresh Sharma',
    message: 'With the blessings of our elders and families, we warmly invite you to join the royal wedding celebrations of Rahul and Priya in Jaipur.',
    gallery: [
      { src: 'assets/images/couple-hindu.png', caption: 'Palace Courtyard Portrait' },
      { src: 'assets/images/hero-stationery.png', caption: 'Heirloom Stationery' },
      { src: 'assets/images/couple-sikh.png', caption: 'Golden Hour Celebration' }
    ]
  },
  'ayaan-and-zoya': {
    templateId: '14-moonlit-nikah',
    couple: { first: 'Ayaan', second: 'Zoya', short: 'A & Z' },
    rsvpMessage: 'Hello, I received the wedding invitation of Ayaan and Zoya. I am happy to confirm my attendance.',
    dateISO: '2027-03-05T19:30:00+05:30',
    dateDisplay: 'Friday, 5 March 2027',
    timeDisplay: 'Nikah 7:30 PM · Dinner Reception 8:30 PM',
    family: 'Mrs. Shabana & Mr. Imran Qureshi · Mrs. Naseem & Mr. Sameer Mirza',
    message: 'Under quiet stars and soft lantern glow, we warmly invite you to bless the Nikah ceremony of Ayaan and Zoya.',
    gallery: [
      { src: 'assets/images/couple-muslim.png', caption: 'Moonlit Archway' },
      { src: 'assets/images/couple-modern.png', caption: 'Dusk Courtyard Walk' },
      { src: 'assets/images/hero-stationery.png', caption: 'Keepsake Suite' }
    ]
  }
};
