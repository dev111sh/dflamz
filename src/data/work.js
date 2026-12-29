/* ---------------------------------------------------------------------
   PROJECTS — past work and events. Replaces the Press Kit page.
   img:null renders the branded placeholder until a photo is added.

   - img / gallery: IMAGE SLOT KEYS from src/assets/images.js (not raw
     filenames) — that is what <Media slot={...}> and <Gallery slots={...}>
     resolve. To add a photo: drop the file in src/assets/projects/, import
     it in images.js under a pj* key, then reference that key here.
   - partners: display names of collaborators. A name that matches an entry
     in ALLIES or CLIENTS renders with that partner's logo on the detail page.
   - stats: headline numbers for the detail page. Only figures actually
     stated in this project's own summary/body/highlights — never invented.
     [] omits the stats strip entirely.
   - layout: "gallery" for photo-rich projects (hero + gallery grid) or
     "editorial" for photo-poor projects (typographic treatment, no images
     anywhere on the page — not even a placeholder).
   --------------------------------------------------------------------- */
export const PROJECTS = [
  {
    slug: 'global-sound',
    title: 'Global Sound Tour',
    year: '2025 to present',
    location: 'Mayfair, Central London',
    img: 'pjUkTour',
    gallery: ['evGlobalSoundIpswich', 'pjEasterLondon'],
    layout: 'gallery',
    tags: ['Flagship Brand', 'Nightlife', 'Multi Genre'],
    summary:
      "Our flagship event brand, born in Mayfair and built around a single DJ taking a room through the world's music in one continuous set.",
    body: 'Global Sound Tour started in the heart of Mayfair as an exclusive nightlife concept and has grown into a recognised music experience. Where most DJ events split the night between several selectors, Global Sound runs on one carefully curated journey: Afrobeats, Amapiano, House, Hiphop, R&B, Dancehall, UK Garage, Bashment, Soca, Reggae, Latin, old school classics and global anthems, sequenced to pull a mixed crowd onto the same dancefloor. The draw is the programming. Seamless transitions, musical storytelling and constant crowd reading keep the room engaged from the first record to the last, and the brand continues to grow around audiences who care about exceptional DJing and genuine musical range.',
    highlights: [
      'Originated in Mayfair, Central London',
      "D'Flamz flagship entertainment brand",
      'A single curated multi genre journey per event',
      'Premium nightlife experience built on music selection and crowd engagement',
    ],
    /* No figures stated in the copy — stats strip is omitted on the detail page. */
    partners: [],
    stats: [],
  },
  {
    slug: 'bpm-festival',
    title: 'BPM Music Festival',
    year: '2021',
    location: 'Wave Beach, Lagos',
    img: 'pjBpm',
    gallery: ['pjBpm', 'pjBpmShawn'],
    layout: 'gallery',
    tags: ['Festival', 'Beach', '10+ DJs'],
    summary:
      "One of Lagos' largest beach music experiences, run in partnership with Wave Beach and Wakanow. Seventeen hours, more than ten DJs, thousands in attendance.",
    body: "D'Flamz partnered with Wave Beach and Wakanow to build BPM, a beachfront festival that ran from noon straight through to five the following morning. More than ten DJs took turns across Afrobeats, Amapiano, House, Hiphop, old school and global sounds, giving the crowd a genuinely multi genre day and night rather than a single lane. It pulled thousands of music lovers to the beach and stands as one of our largest production undertakings to date.",
    highlights: [
      'Partnership with Wave Beach and Wakanow',
      'More than 10 professional DJs',
      '17 hours of continuous music',
      'Largescale event production and audience engagement',
    ],
    partners: ['Wave Beach', 'Wakanow'],
    stats: [
      { n: '10+', l: 'DJs' },
      { n: '17', l: 'Hours' },
      { n: '1000s', l: 'Attendees' },
    ],
  },
  {
    slug: 'kiss-dj-academy',
    title: 'Kiss DJ Academy',
    year: '2019',
    location: 'Lagos, Nigeria',
    img: 'pjKissAcademyFlammzy',
    gallery: ['pjKissAcademyFlammzy', 'pjKissAcademyStudio'],
    layout: 'gallery',
    tags: ['Talent Development', 'Radio', 'Training'],
    summary:
      'A talent development programme built with Kiss FM 98.9 Lagos to find, train and mentor DJs looking to turn the craft into a career.',
    body: "Working with Kiss FM 98.9 Lagos, we built an academy that went beyond technical training. Participants got practical DJ instruction, live performance opportunities and mentorship from working professionals, which is the combination that actually moves someone from hobbyist to bookable. The standout graduate was awarded a management deal with D'Flamz, giving them a direct route into the professional circuit rather than leaving them to figure it out alone.",
    highlights: [
      'Partnership with Kiss FM 98.9 Lagos',
      'Professional DJ training and mentorship',
      'Live performance experience',
      'Management contract awarded to the top graduate',
    ],
    partners: ['Kiss FM Lagos 98.9'],
    stats: [{ n: '1', l: 'Management deal' }],
  },
  {
    slug: 'mavin-campaign',
    title: 'Mavin Records Campaign',
    year: '2014',
    location: 'Nationwide, Nigeria',
    img: 'pjMavin',
    gallery: ['pjReekadoBanksFlammzy', 'pjMavinFlammzy', 'pjDJMavin'],
    layout: 'gallery',
    tags: ['Music Promotion', 'Distribution', 'Radio'],
    summary:
      "A nationwide promotion and distribution campaign supporting Mavin Records' emerging artists, including Reekado Banks, Korede Bello and Di'Ja.",
    body: "D'Flamz partnered with Mavin Records to introduce the label's new generation to audiences across Nigeria. The work ran through club promotion, DJ activations, radio support and grassroots marketing, the channels that actually break a record in Nigeria rather than just announce it. The campaign fed into a strong run for the artists involved, with Reekado Banks going on to take both Headies Rookie of the Year and Next Rated.",
    highlights: [
      'Strategic music promotion and distribution',
      'Club and DJ activation campaigns',
      'Radio and industry engagement',
      'Campaign period culminating in multiple Headies honours',
    ],
    partners: ['Mavin'],
    stats: [
      { n: '3', l: 'Artists supported' },
      { n: '2', l: 'Headies honours' },
    ],
  },
  {
    slug: 'international-promotions',
    title: 'International Artist & DJ Promotions',
    year: 'Ongoing',
    location: 'Lagos and international',
    img: 'pjVuligateFlyer',
    gallery: [
      'pjReekadoBanksFlammzy',
      'pjVuligateRadio',
      'pjVuligateStage',
      'pjVuligateClub',
      'pjVuligateStreet',
      'pjIntlJobeLeicester',
      'pjIntlJobeCity105',
      'pjIntlWondaArtwork',
      'pjJobeLondonFLammzy',
      'pjNtoshGaziFlammzy',
    ],
    layout: 'gallery',
    tags: ['International', 'Touring', 'Media'],
    summary:
      'Promotional tours, media runs and club engagements connecting international artists and DJs with Nigerian audiences.',
    body: 'We have built a track record of bringing international talent into the Lagos scene and giving them a real route to an audience rather than a single booking. Working with promoters, media houses, venues and nightlife partners, we have coordinated campaigns and performances for artists including Ntosh Gazi and Jobe London from South Africa, DJ Toyor from Ghana, T Brixton from the UK and Dean Kelly from the US, among others. It is the side of the business that makes us a useful bridge in both directions.',
    highlights: [
      'International artist and DJ promotions',
      'Media and press coordination',
      'Club and venue partnerships',
      'Cross border entertainment collaborations',
    ],
    partners: [],
    stats: [
      { n: '5+', l: 'International artists' },
      { n: '4', l: 'Countries' },
    ],
  },
  // {
  //   slug: 'john-vuligate-tour',
  //   title: 'John Vuligate Media Tour',
  //   year: '2023',
  //   location: 'Lagos, Nigeria',
  //   img: 'pjVuligateFlyer',
  //   gallery: ['pjVuligateFlyer', ],
  //   layout: 'gallery',
  //   tags: ['Media Tour', 'Radio', 'Artist Promotion'],
  //   partners: [],
  //   stats: [
  //     { n: '7', l: 'Radio stations' },
  //     { n: '9', l: 'Days' },
  //     { n: '1', l: 'Artist' },
  //   ],
  //   summary:
  //     "A nine-day media run putting John Vuligate in front of Lagos radio, powered end to end by D'Flamz.",
  //   body: "D'Flamz built and ran the media tour for John Vuligate across nine days in April, moving him through seven Lagos stations including City 105.1, Rhythm 93.7, Vybz 94.5, Eko 89.7, Max 102.3 and 98.5, alongside Aforevo. The run paired station interviews with club appearances and on-the-ground activation, which is what turns airtime into an actual audience rather than a schedule of visits. Coordinating that many stations inside one window takes relationships, and this is the part of the business those relationships were built for.",
  //   highlights: [
  //     'Seven Lagos radio stations across nine days',
  //     'Station interviews paired with club appearances',
  //     'Full media coordination and scheduling',
  //     "Powered end to end by D'Flamz",
  //   ],
  // },
];

/* ---------------------------------------------------------------------
   EVENTS — upcoming and past shows.
   - date: ISO format (YYYY-MM-DD) so it sorts and filters reliably
   - dj: slug from ROSTER, or null for a D'Flamz brand event
   - img: filename in src/assets/events/, or null for branded placeholder
   - ticketUrl: null hides the ticket button
   - sponsored: true marks a paid listing slot (external DJ or promoter)
   - dj: the HEADLINE act; lineup: supporting DJs, so a single-DJ event
     needs only `dj`
   - gallery: IMAGE SLOT KEYS from src/assets/images.js (see PROJECTS note),
     mainly for past events where the photos are the proof of the night
   - description: longer copy for the detail page; null falls back to blurb
   - price: display string e.g. "From £15", or null to hide
   - endDate: ISO date of the final night for multi date runs. Omit for
     singlenight events. Upcoming/Past filtering uses endDate when present
     so a run stays Upcoming until the last night has passed.
  - socialUrl: link to the announcement post. Optional; renders a
     secondary link, not a ticket button. null hides it.
   - ctaLabel: optional override for the ticket button text (default
     "Get Tickets"), e.g. "RSVP" for free/guestlist events. Only used
     when ticketUrl is set.
   --------------------------------------------------------------------- */
export const EVENTS = [
  {
    slug: 'london-to-lagos',
    title: 'From London to Lagos with DJ TAI',
    date: '2026-08-21',
    endDate: '2026-08-23',
    time: '10:00 PM',
    venue: 'Marriott and Bheerhugz Café Chevron',
    city: 'Lagos, Nigeria',
    dj: 'tai',
    img: 'evLondonToLagos',
    gallery: [],
    lineup: [],
    tags: ['Open Format', 'Nightlife', 'Two Nights'],
    blurb:
      'DJ TAI brings his London open format sound to Lagos across two nights, Friday at the Marriott and Sunday at Bheerhugz Café Chevron.',
    description:
      "DJ TAI is a London based open format DJ whose sets move between future beats, Afrobeats, Afro house, Amapiano, Hiphop, R&B and dancehall. He plays two Lagos dates: Friday 21 August at the Marriott from 10pm, and Sunday 23 August at Bheerhugz Café Chevron from 4pm. Same range across both, pitched late for the Friday and for a daytime crowd on the Sunday. Powered by D'Flamz, supported by Marriott and Bheerhugz Café.",
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'kiss-timaya-afterparty',
    title: 'Timaya Official Afterparty',
    date: '2026-08-22',
    time: '11:00 PM',
    venue: 'Tunnel Vision London',
    city: 'London, UK',
    dj: 'kiss',
    img: 'evKissTimaya',
    gallery: [],
    lineup: [],
    tags: ['Afterparty', 'Afrobeats'],
    blurb:
      'DJ Kiss performed at the official Timaya afterparty at Tunnel Vision London, running from 11pm through to 4am.',
    description:
      "The official afterparty for Timaya's London show, held at Tunnel Vision on Jewry Street with DJ Kiss performing, running 11pm to 4am. Presented by SMADE Group and DM Records.",
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'nigerian-corner-carnival',
    title: 'Nigerian Corner at Notting Hill Carnival',
    date: '2026-08-30',
    endDate: '2026-08-31',
    time: null,
    venue: 'Nigerian Corner, Notting Hill',
    city: 'London, UK',
    dj: 'flammzy',
    img: 'evNigerianCorner',
    gallery: ['evNhcDecks', 'evNhcCrowd'],
    lineup: [],
    tags: ['Carnival', 'Afrobeats', 'London'],
    blurb:
      'DJ Flammzy plays Nigerian Corner at Notting Hill Carnival, back for its 40th year.',
    description:
      'DJ Flammzy performs at Nigerian Corner, the Nigerian presence at Notting Hill Carnival, marking its 40th year. Carnival runs across the August bank holiday weekend, with the street celebration on Sunday 30 and Monday 31 August 2026 and the main adult parade on the Monday. Supported by AfriChange and Air Peace.',
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'shawn-uk-tour',
    title: 'DJ Shawn UK Tour 2026',
    date: '2026-10-02',
    endDate: '2026-10-31',
    time: null,
    venue: 'London, Glasgow, Bradford, Manchester and Liverpool',
    city: 'United Kingdom',
    dj: 'shawn',
    img: 'evShawnUkTour',
    gallery: [],
    lineup: [],
    tags: ['UK Tour', 'Nightlife', 'Afrobeats'],
    blurb:
      "DJ Shawn's UK tour runs through October across five cities, with more dates to be announced.",
    description:
      "DJ Shawn takes the UK across October 2026: London on the 2nd, Glasgow on the 3rd, Bradford on the 10th, Manchester on the 17th and Liverpool on the 31st. More dates to follow. Part of The Awesome Tour 2026, with Japa Wave, Piano Wave, DAB, Braunie and D'Flamz.",
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'nova-turkish-night',
    title: 'Turkish Night at Nova Restaurant',
    date: '2026-09-04',
    time: null,
    venue: 'Nova Restaurant, 2 Kendal Ave',
    city: 'London, UK',
    dj: 'yilmaz',
    img: 'evNovaTurkishNight',
    gallery: [],
    lineup: [],
    tags: ['Turkish Night', 'Restaurant', 'London'],
    blurb:
      "Yilmaz Sumbul plays Turkish Night at Nova Restaurant in West London, marking the venue's relaunch.",
    description:
      'Nova Restaurant relaunches with a Turkish Night on Friday 4 September 2026, with Yilmaz Sumbul on the decks. Nova is at 2 Kendal Avenue, London W3 0PA.',
    price: null,
    ticketUrl: null,
    socialUrl: 'https://www.instagram.com/reel/DcvmaScMhuU/',
    sponsored: false,
  },
  {
    slug: 'global-sound-mayfair',
    title: 'Global Sound',
    date: '2026-09-12',
    time: '10:00 PM',
    venue: 'Mayfair',
    city: 'London, UK',
    dj: 'flammzy',
    img: 'evGlobalSoundLondon',
    gallery: [],
    lineup: [],
    tags: ['Global Sound', 'Nightlife'],
    blurb:
      'The flagship Global Sound night returns to Mayfair. One DJ, one continuous journey through global music.',
    description: null,
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'saturday-nostalgia',
    title: 'Saturday Nostalgia at 280 Degrees',
    date: '2026-09-26',
    time: '8:00 PM',
    venue: '280 Degrees, 280 Kilburn High Rd',
    city: 'London, UK',
    dj: 'jimi',
    img: 'evSaturdayNostalgia',
    gallery: [],
    lineup: [],
    tags: ['Nostalgia', 'Afrobeats', 'Classics', 'London'],
    blurb:
      'Jimi D Baldheaded Guy plays Saturday Nostalgia at 280 Degrees in Kilburn, 8pm through to 3am.',
    description:
      'Saturday Nostalgia at 280 Degrees, 280 Kilburn High Road, with Jimi D Baldheaded Guy on the decks from 8pm until 3am on Saturday 26 September 2026. Afrigroove on the Dancefloor: Afrobeats, Afropop, Nigerian classics, Highlife and Juju. Table bookings recommended on 0207 328 8832 or 07375 047447.',
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  // date is a September placeholder; individual city dates unannounced.
  // Replace with the real start date (and endDate) once Kiss announces.
  {
    slug: 'kiss-europe-tour',
    title: 'Ajayi in Europe Tour',
    date: '2026-09-30',
    time: null,
    venue: 'Paris, Rome, London, Berlin, Madrid and Athens',
    city: 'Europe',
    dj: 'kiss',
    img: 'evKissEurope',
    gallery: [],
    lineup: [],
    tags: ['Tour', 'Europe', 'Nightlife'],
    blurb:
      'DJ Kiss takes the Ajayi in Europe tour through six cities in September. Individual dates to be announced.',
    description:
      'DJ Kiss brings her sound to Europe across six cities: Paris, Rome, London, Berlin, Madrid and Athens. The tour runs in September 2026 and individual dates are still to be announced. Check back here or follow her for city announcements as they land.',
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'vibelab-forest-edition',
    title: 'Vibelab Forest Edition',
    date: '2026-09-05',
    time: '10:00 PM',
    venue: 'North London, location announced on the day',
    city: 'London, UK',
    dj: 'kiss',
    lineup: ['nekkadex'],
    img: 'evVibelabForest',
    gallery: [],
    tags: ['Forest Edition', 'House', 'All Night'],
    blurb:
      "Vibelab's first event takes twelve hours of nonstop music outdoors into a North London forest. DJ Kiss and Nekka Dex are on the lineup.",
    description:
      "Vibelab's first ever event runs from 10pm on Saturday 5 September through to 10am, twelve hours of continuous music at an outdoor North London location announced on the day. DJ Kiss and Nekka Dex both play, alongside a wider lineup including Ain't That Patchie, Afrocentric, Clipper, David Charles, Gappy Ryder, Joel S, Kenny Hypa, Marcus Mae, Married2House and Shotime. Free entry.",
    price: 'Free',
    ticketUrl: null,
    sponsored: false,
  },
  {
    slug: 'ocean11-independence-launch',
    title: 'Ocean 11 Launch Nigerian Independence',
    date: '2026-10-03',
    time: '10:00 PM',
    venue: 'Tunnel Vision Club & Lounge, 37 Jewry Street',
    city: 'London, UK',
    dj: 'homdiggy',
    lineup: '',
    // lineup: ['flammzy'],
    img: 'evOcean11Independence',
    gallery: ['evOcean11Independence1', 'evOcean11Independence2'],
    // lineup: ['Homdiggy', 'Fire DJ Flammzy'],
    tags: ['Independence', 'Afrobeats', 'Amapiano', 'London'],
    blurb:
      'The official launch of Ocean 11, on Nigerian Independence weekend, with guest DJs Homdiggy. Free entry with guestlist registration.',
    description:
      'Ocean 11 launches on Saturday 3 October at Tunnel Vision Club & Lounge, 37 Jewry Street, for a Nigerian Independence night with guest DJs across Afrobeats, Amapiano, Hiphop, R&B and more, from 10pm. Free entry with guestlist registration; last entry 1am.',
    price: 'Free with guest list',
    ticketUrl: 'https://luma.com/xuniqtwo?utm_source=ocean11',
    ctaLabel: 'RSVP',
    sponsored: false,
  },
  {
    slug: 'so-funked-pioneer-in-the-house',
    title: 'So Funked presents Pioneer in the House',
    date: '2026-10-03',
    time: '9:00 PM',
    venue: 'After IX at Chargal Mayfair (lower level), 11 Berkeley Street',
    city: 'London, UK',
    dj: 'moniz',
    img: 'evSoFunked',
    gallery: [],
    lineup: [],
    tags: ['House', 'Mayfair', 'Residency'],
    blurb:
      'DJ Moniz holds his After IX residency at Chargal Mayfair, with special guest DJ Pioneer.',
    description:
      'So Funked presents Pioneer in the House at After IX, Chargal Mayfair, on the lower level at 11 Berkeley Street. Resident DJ Moniz is joined by special guest DJ Pioneer from 9pm till late. VIP tables, priority entry and birthday shoutouts available.',
    price: null,
    ticketUrl:
      'https://motickets.co.uk/details/so-funked-presents-pioneer-in-the-house',
    sponsored: false,
  },
  {
    slug: 'global-sound-london',
    title: 'Global Sound Tour Central London',
    date: '2026-10-02',
    time: '09:00 PM',
    venue: 'Soho',
    city: 'London, UK',
    dj: 'flammzy',
    img: 'evGlobalSoundTourFriSat',
    gallery: [],
    lineup: [],
    tags: ['Global Sound', 'Nightlife'],
    blurb:
      'Global Sound returns on two nights in London with Fire DJ Flammzy. ',
    description:
      'Friday 2nd October at Soho, Saturday 3rd October at Clapham. One DJ, on a mission to one continuous journey through global music.',
    price: null,
    ticketUrl: 'https://instagram.com/deejayflammzy',
    sponsored: false,
  },
  {
    slug: 'rakkas-turkish-night',
    title: 'Turkish Night at Rakkas',
    date: '2026-10-02',
    time: '09:00 PM',
    venue: 'Rakkas Restaurant & Lounge, 369 Green Lanes',
    city: 'London, UK',
    dj: 'yilmaz',
    img: 'evRakkasTurkishNight',
    gallery: [],
    lineup: [],
    tags: ['Turkish Night', 'Restaurant', 'London'],
    blurb:
      'Yilmaz Sumbul plays Turkish Night at Rakkas in North London, with fire dancers and a mirror man from 9PM.',
    description:
      'Rakkas Restaurant & Lounge hosts a Turkish Night on Friday 2 October 2026, 9PM to 1AM at 369 Green Lanes, London N4 1DY. Fire dancers and a mirror man perform from 9PM, with Yilmaz Sumbul on the decks from 10PM to 1AM and dance shows throughout the night. Bar tables are £30pp minimum spend with nibbles on the table, and seating tables are £60pp minimum spend with hot and cold meze on the table. Car park available.',
    price: '£30pp min',
    ticketUrl: 'https://rakkas.co.uk/reservation/',
    ctaLabel: 'Reserve a Table',
    sponsored: false,
  },
  {
    slug: 'global-sound-ipswich-halloween',
    title: 'Global Sound UK Tour: Ipswich Halloween',
    date: '2026-10-31',
    time: '10:00 PM',
    venue: 'Supperclub Ipswich, 10A Tacket St',
    city: 'Ipswich, UK',
    dj: 'flammzy',
    img: 'evGlobalSoundIpswich',
    gallery: [],
    lineup: [],
    tags: ['Global Sound', 'Halloween', 'Nightlife'],
    blurb:
      'The Global Sound UK Tour lands in Ipswich on Halloween night with Fire DJ Flammzy. One DJ, one continuous journey through global music.',
    description:
      "D'Flamz presents the Global Sound UK Tour in Ipswich with Fire DJ Flammzy, a Halloween night at Supperclub, 10A Tacket St, Ipswich, Suffolk. Doors and music from 10PM local time on Saturday 31st October 2026. One DJ, one continuous journey through global music. Halloween costume required, DM for ticket policy and bookings.",
    price: null,
    ticketUrl: 'https://www.instagram.com/supperclubipswich',
    sponsored: false,
  },
  {
    slug: 'shellings-afrobeats-plug-show',
    title: 'DJ Shellings on The Afrobeats Plug Show',
    date: '2026-10-23',
    time: '08:00 PM',
    venue: 'Colourful Radio (online and DAB)',
    city: 'UK',
    dj: 'shellings',
    img: 'evShellingsPlugShow',
    gallery: [],
    lineup: [],
    tags: ['Radio', 'Guest Mix', 'Amapiano'],
    blurb:
      "D'Flamz producer and DJ Shellings joins Flo & Vina as the guest on The Afrobeats Plug Show on Colourful Radio.",
    description:
      'DJ Shellings was the guest on The Afrobeats Plug Show with Flo & Vina on Colourful Radio, Friday 23 October 2026 at 8PM UK. The show airs Fridays on colourful.com and on DAB.',
    price: null,
    ticketUrl: 'https://www.colourful.com/shows/flo',
    ctaLabel: 'Listen on Colourful',
    sponsored: false,
  },
  {
    slug: 'jungle-fever-2026',
    title: 'ParteeAnimalz: Jungle Fever',
    date: '2026-12-26',
    time: '11:00 PM',
    venue: 'D19th Fatai Irawo St., Ajao Estate',
    city: 'Lagos, Nigeria',
    dj: 'scandamile',
    lineup: ['lemmy'],
    img: 'evJungleFever',
    gallery: [],
    tags: [
      'Afrohouse',
      '3 Step',
      'Gqom',
      'House',
      'Amapiano',
      "Sponsored by D'Flamz",
    ],
    blurb:
      "Scandamile Mercury hosts ParteeAnimalz: Jungle Fever in Lagos with DJ SoulFiyah and DJ Lemmy. Sponsored by D'Flamz.",
    description:
      'SCANDAMILE MERCURY PRESENTS PARTEE ANIMALZ JUNGLE FEVER. Deep in the wild, something is stirring. Answer the call. Leave the ordinary behind and step into a night where instinct takes over and rhythm runs free. A gathering of untamed energy, wild creatures and nocturnal spirits. No rules, just pure animal instinct. The jungle is calling. Will you answer? Secure your place in the wild. RSVP NOW.',
    price: null,
    // ticketUrl: 'https://junglefever2026.netlify.app', // '/rsvp/jungle-fever-2026/', // swap for https://junglefever.dflamz.com once the domain is live
    ctaLabel: 'RSVP',
    sponsored: false,
  },
  {
    slug: 'next-dj-star-2',
    title: 'Next DJ Star: Second Edition',
    date: '2026-12-27',
    time: null,
    venue: 'No. 12 Okuyemi Street, Itire',
    city: 'Lagos, Nigeria',
    dj: null,
    img: 'evNextDjStar',
    gallery: [],
    lineup: [],
    tags: ['Competition', 'Lagos', 'DJ Showcase'],
    blurb:
      'Vibemaster Entertainment and Itire Breed present the second edition of Next DJ Star: 10 finalists, 5 stages, 1 winner.',
    description:
      'Vibemaster Entertainment in collaboration with Itire Breed presents Next DJ Star (Second Edition) on Sunday 27 December 2026 at No. 12 Okuyemi Street, Itire, Lagos. Prizes: 1st, a DJ controller plus cash; 2nd, headphones plus cash; 3rd, cash. 10 finalists, 5 stages, 1 winner, with an open mic and a cash prize as a side attraction.',
    price: 'Free',
    ticketUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeyMEnKoENJEWHWYEjNLmAmXm_3Wc9_lb3tuPbX8IGydbpmcA/viewform',
    ctaLabel: 'Register',
    sponsored: false,
  },
  {
    slug: 'gogaga-fest-2026',
    title: 'GOGAGA FEST',
    date: '2026-12-08',
    time: '10:00 PM',
    venue: 'More Time Exclusive Garden & Resort, Okito, Ajegunle, Olodi Apapa',
    city: 'Lagos, Nigeria',
    dj: 'gaga',
    img: 'evGoGagaFest',
    gallery: [],
    lineup: [],
    tags: ['Afrobeats', 'Amapiano', 'Hiphop', 'Festival', 'Lagos'],
    blurb:
      'GOGAGA FEST brings Afrobeats, Amapiano and Hiphop to More Time Exclusive Resort in Apapa, with guest DJs and a free entry night.',
    description:
      "GOGAGA FEST X More Time Exclusive Resort presents an Afrobeats, Amapiano and Hiphop night on Tuesday 8 December 2026 from 10PM WAT at More Time Exclusive Garden & Resort, 1/3 Okito Street by Mosque Bustop, Oregie, Ajegunle, Apapa, Lagos. Hosted by Rukky's Imagination, with guest DJs Kaybee, DJ Fabulous and DJ Strange. Entry is free and reservations are highly recommended. Reservations: WhatsApp 09048938293, 07032863568 or 07040793870.",
    price: 'Free',
    ticketUrl: 'https://wa.me/2349048938293',
    ctaLabel: 'Enquiries & Reservations',
    sponsored: false,
  },
  {
    slug: 'jafix-the-first-rave',
    title: "The First Rave: New Year's Day Special",
    date: '2027-01-01',
    time: '8:00 PM',
    venue: 'Jafix Restaurant & Lounge, 40–42 Norwich Road',
    city: 'Ipswich, UK',
    dj: 'flammzy',
    img: 'evJafixFirstRave',
    gallery: [],
    lineup: [],
    tags: ['Afrobeats', 'Amapiano', 'R&B', 'Dancehall', 'Ipswich'],
    blurb:
      "Fire DJ Flammzy closes out the year's first night at Jafix in Ipswich, with Global Sound from 8PM to 3:30AM on New Year's Day.",
    description:
      "The First Rave, a New Year's Day special at Jafix Restaurant & Lounge, 40–42 Norwich Road, Ipswich IP1 2NJ. Friday 1 January 2027, 8PM to 3:30AM. Music policy by DJ Fire Flammzy (Global Sound): Afrobeats, Amapiano, R&B and Dancehall. Table bookings: 07777 347553.",
    price: null,
    ticketUrl: 'tel:+447777347553',
    ctaLabel: 'Book a Table',
    sponsored: false,
  },
  {
    slug: 'global-sound-nye-2026',
    title: "Global Sound: New Year's Eve",
    date: '2026-12-31',
    time: '9:00 PM',
    venue: 'Tottenham Court Road',
    city: 'London, UK',
    dj: 'flammzy',
    img: 'evGlobalSoundNye',
    gallery: [],
    lineup: [],
    tags: ['Global Sound', 'Nightlife', "New Year's Eve", '18+'],
    blurb:
      "Global Sound rings in New Year's Eve in London with Fire DJ, 9PM to 4AM on Tottenham Court Road.",
    description:
      "Global Sound presents New Year's Eve with Fire DJ on Thursday 31 December 2026, 9PM to 4AM, on Tottenham Court Road, London. One DJ, one continuous journey through global music. Rated 18.",
    price: null,
    ticketUrl: null,
    sponsored: false,
  },
];

/* Filter labels for the Events page */
export const EVENT_FILTERS = ['All', 'Upcoming', 'Past'];
