/* Home page data. Edit this file to change contact details and activities. */
window.WNV = {
  phoneDisplay: '+91 99505 15567',
  whatsapp: '919950515567',            // country code + number, digits only
  email: 'wingsnvoyages247@gmail.com',

  // Set to false once the ratings and review counts below are your real ones.
  sampleData: true,

  destinations: {
    bali: 'Bali', dubai: 'Dubai', singapore: 'Singapore', thailand: 'Thailand',
    japan: 'Japan', swiss: 'Switzerland', maldives: 'Maldives', vietnam: 'Vietnam'
  },
  categories: {
    theme: 'Theme Parks', adventure: 'Adventure Activities', city: 'City Tours', water: 'Water Sports',
    culture: 'Cultural Experiences', cruise: 'Cruises', food: 'Food Experiences', spa: 'Spa & Wellness'
  },

  /* Holiday packages. stay = [place, nights]. plan = one line per day, so days = nights + 1 */
  packages: [
    { id: 'bali', name: 'Bali', scene: 'bali', mood: 'dusk', photo: 'pack-bali.webp', alt: 'Green rice terraces and palms near Ubud, Bali', stay: [['Ubud', 2], ['Kuta', 3]],
      plan: ['Arrive in Bali, transfer to Ubud', 'Rice terraces, Monkey Forest and a temple visit', 'Kintamani volcano view, then drive to Kuta', 'Water sports at Tanjung Benoa, sunset at Uluwatu', 'Free day, or add a Nusa Penida trip', 'Transfer to the airport'] },
    { id: 'thailand', name: 'Thailand', scene: 'thailand', mood: 'day', photo: 'pack-thailand.webp', alt: 'Wat Arun temple beside the river in Bangkok', stay: [['Pattaya', 2], ['Bangkok', 3]],
      plan: ['Arrive in Bangkok, drive to Pattaya', 'Coral Island by speedboat', 'Nong Nooch garden, then drive to Bangkok', 'Temple tour and evening river cruise', 'Safari park or a shopping day', 'Transfer to the airport'] },
    { id: 'vietnam', name: 'Vietnam', scene: 'vietnam', mood: 'night', photo: 'pack-vietnam.webp', alt: 'Limestone islands in Ha Long Bay, Vietnam', stay: [['Hanoi', 2], ['Ha Long', 1], ['Da Nang', 2]],
      plan: ['Arrive in Hanoi', 'Hanoi old quarter and city tour', 'Ha Long Bay, night on board the cruise', 'Return to Hanoi, fly to Da Nang', 'Ba Na Hills, evening in Hoi An', 'Transfer to the airport'] },
    { id: 'kashmir', name: 'Kashmir', scene: 'kashmir', mood: 'dawn', photo: 'pack-kashmir.webp', alt: 'Shikara boats on Dal Lake, Srinagar', stay: [['Srinagar', 2], ['Pahalgam', 2], ['Houseboat', 1]],
      plan: ['Arrive in Srinagar, shikara ride on Dal Lake', 'Day trip to Gulmarg', 'Drive to Pahalgam by way of Avantipora', 'Betaab and Aru valleys', 'Back to Srinagar, Mughal gardens, houseboat stay', 'Transfer to the airport'] },
    { id: 'dubai', name: 'Dubai', scene: 'dubai', mood: 'sand', photo: 'pack-dubai.webp', alt: 'Dubai skyline and Burj Khalifa at night', stay: [['Dubai', 4]],
      plan: ['Arrive in Dubai, Marina dhow cruise', 'City tour and Burj Khalifa', 'Desert safari with dinner', 'Day trip to Abu Dhabi', 'Transfer to the airport'] },
    { id: 'singapore', name: 'Singapore', scene: 'singapore', mood: 'night', photo: 'pack-singapore.webp', alt: 'Supertrees at Gardens by the Bay, Singapore', stay: [['Singapore', 4]],
      plan: ['Arrive in Singapore, Night Safari', 'City tour and Gardens by the Bay', 'Sentosa Island', 'Universal Studios', 'Transfer to the airport'] },
    { id: 'japan', name: 'Japan', scene: 'japan', mood: 'dawn', photo: 'pack-japan.webp', alt: 'Mount Fuji reflected in Lake Kawaguchi, Japan', stay: [['Tokyo', 3], ['Kyoto', 2], ['Osaka', 1]],
      plan: ['Arrive in Tokyo', 'Asakusa, Shibuya and city sights', 'Mount Fuji and Hakone day trip', 'Bullet train to Kyoto, walk in Gion', 'Fushimi Inari and Arashiyama', 'Nara stop, evening in Osaka', 'Transfer to Osaka airport'] },
    { id: 'swiss', name: 'Switzerland', scene: 'swiss', mood: 'day', photo: 'pack-swiss.webp', alt: 'Lauterbrunnen valley and cliffs, Switzerland', stay: [['Zurich', 1], ['Interlaken', 3], ['Lucerne', 2]],
      plan: ['Arrive in Zurich', 'Train to Interlaken', 'Jungfraujoch excursion', 'Lauterbrunnen and Grindelwald', 'Scenic train to Lucerne, lake walk', 'Mount Titlis excursion', 'Train to Zurich airport'] },
    { id: 'maldives', name: 'Maldives', scene: 'maldives', mood: 'dusk', photo: 'pack-maldives.webp', alt: 'Turquoise coral atoll in the Maldives', stay: [['Island resort', 3]],
      plan: ['Arrive in Malé, transfer to the resort', 'Reef snorkelling', 'Sandbank trip or spa time', 'Transfer to the airport'] }
  ],
  packageIncludes: ['Hotel stay', 'Daily breakfast', 'Airport transfers', 'Sightseeing in the plan'],
  packageExcludes: 'Flights, visa and personal expenses can be added to your quote.',

  /* scene = drawing used on the card, mood = its colours (day, dawn, dusk, night, sand) */
  activities: [
    { id: 'batur', title: 'Mount Batur sunrise trek with breakfast', dest: 'bali', cat: 'adventure', scene: 'swiss', mood: 'dawn', photo: 'act-batur.webp', alt: 'Sunrise over the volcanoes of Bali', rating: 4.8, reviews: 412, time: '8 hours', points: ['Hotel pick-up before dawn', 'Local trekking guide', 'Breakfast at the summit'] },
    { id: 'surf', title: 'Beginner surf lesson in Kuta', dest: 'bali', cat: 'water', scene: 'wave', mood: 'day', photo: 'act-surf.webp', alt: 'Waves rolling in on the coast of Bali', rating: 4.7, reviews: 236, time: '2 hours', points: ['Board and rash vest included', 'Small groups', 'Qualified instructor'] },
    { id: 'kecak', title: 'Uluwatu temple and Kecak fire dance', dest: 'bali', cat: 'culture', scene: 'bali', mood: 'dusk', photo: 'act-kecak.webp', alt: 'Kecak dancers in Bali', rating: 4.6, reviews: 508, time: '5 hours', points: ['Clifftop temple visit', 'Reserved dance seats', 'Return transfers'] },
    { id: 'safari', title: 'Red dune desert safari with dinner', dest: 'dubai', cat: 'adventure', scene: 'balloon', mood: 'sand', photo: 'act-safari.webp', alt: 'Desert safari cars on the dunes near Dubai', rating: 4.7, reviews: 1290, time: '6 hours', points: ['Dune drive in a 4x4', 'Camp dinner with vegetarian choices', 'Hotel pick-up'] },
    { id: 'dxbcity', title: 'Old and new Dubai in one day', dest: 'dubai', cat: 'city', scene: 'dubai', mood: 'day', photo: 'act-dxbcity.webp', alt: 'Dubai Creek seen from an abra boat', rating: 4.5, reviews: 344, time: '8 hours', points: ['Creek crossing by abra', 'Gold and spice souks', 'Downtown photo stops'] },
    { id: 'dhow', title: 'Dubai Marina dhow dinner cruise', dest: 'dubai', cat: 'cruise', scene: 'cruise', mood: 'night', photo: 'act-dhow.webp', alt: 'Dubai Marina at night', rating: 4.4, reviews: 671, time: '2 hours', points: ['Buffet dinner on board', 'Upper-deck seating', 'Live music'] },
    { id: 'uss', title: 'Universal Studios Singapore day ticket', dest: 'singapore', cat: 'theme', scene: 'wheel', mood: 'dusk', photo: 'act-uss.webp', alt: 'Entrance of Universal Studios Singapore', rating: 4.8, reviews: 2140, time: 'Full day', points: ['One-day park entry', 'E-ticket sent to you', 'Transfers can be added'] },
    { id: 'gardens', title: 'Gardens by the Bay and Marina night walk', dest: 'singapore', cat: 'city', scene: 'singapore', mood: 'night', photo: 'act-gardens.webp', alt: 'Supertrees lit up at night in Singapore', rating: 4.7, reviews: 893, time: '4 hours', points: ['Both cooled domes', 'Evening light show', 'Local guide'] },
    { id: 'hawker', title: 'Hawker centre tasting tour', dest: 'singapore', cat: 'food', scene: 'food', mood: 'sand', photo: 'act-hawker.webp', alt: 'Maxwell Food Centre in Singapore', rating: 4.6, reviews: 187, time: '3 hours', points: ['Six tasting stops', 'Vegetarian route on request', 'Small group'] },
    { id: 'phiphi', title: 'Phi Phi islands snorkelling by speedboat', dest: 'thailand', cat: 'water', scene: 'wave', mood: 'dawn', photo: 'act-phiphi.webp', alt: 'Longtail boat in a green bay at the Phi Phi islands', rating: 4.6, reviews: 1022, time: '8 hours', points: ['Snorkel gear included', 'Lunch on the island', 'Pick-up from Phuket hotels'] },
    { id: 'bkk', title: 'Bangkok temples and river ferry tour', dest: 'thailand', cat: 'city', scene: 'thailand', mood: 'day', photo: 'act-bkk.webp', alt: 'Tower of Wat Arun in Bangkok', rating: 4.5, reviews: 760, time: '5 hours', points: ['Three major temples', 'Ferry rides included', 'English-speaking guide'] },
    { id: 'tuktuk', title: 'Bangkok street food by tuk-tuk', dest: 'thailand', cat: 'food', scene: 'food', mood: 'dusk', photo: 'act-tuktuk.webp', alt: 'Tuk-tuk on a busy street in Bangkok Chinatown', rating: 4.9, reviews: 655, time: '4 hours', points: ['Evening tuk-tuk ride', 'Night market stops', 'Tell us your diet in advance'] },
    { id: 'disney', title: 'Tokyo Disneyland one-day passport', dest: 'japan', cat: 'theme', scene: 'castle', mood: 'dawn', photo: 'act-disney.webp', alt: 'Castle at Tokyo Disneyland at night', rating: 4.8, reviews: 1875, time: 'Full day', points: ['One-day park entry', 'E-ticket sent to you', 'Date can be chosen when booking'] },
    { id: 'tea', title: 'Kyoto tea ceremony and shrine walk', dest: 'japan', cat: 'culture', scene: 'japan', mood: 'sand', photo: 'act-tea.webp', alt: 'Bowls of matcha tea with Japanese sweets', rating: 4.9, reviews: 421, time: '3 hours', points: ['Tea with a trained host', 'Walk through the old town', 'Kimono hire can be added'] },
    { id: 'osaka', title: 'Osaka evening food walk in Dotonbori', dest: 'japan', cat: 'food', scene: 'food', mood: 'night', photo: 'act-osaka.webp', alt: 'Neon signs in Dotonbori, Osaka', rating: 4.7, reviews: 298, time: '3 hours', points: ['Five food stops', 'Local host', 'Small group'] },
    { id: 'paraglide', title: 'Tandem paragliding over Interlaken', dest: 'swiss', cat: 'adventure', scene: 'swiss', mood: 'day', photo: 'act-paraglide.webp', alt: 'Paragliding beside a snowy peak in the Alps', rating: 4.9, reviews: 540, time: '2 hours', points: ['Licensed pilot', 'All equipment included', 'Weather-safe rebooking'] },
    { id: 'lucerne', title: 'Lake Lucerne cruise with mountain views', dest: 'swiss', cat: 'cruise', scene: 'cruise', mood: 'day', photo: 'act-lucerne.webp', alt: 'Steamboat on Lake Lucerne', rating: 4.6, reviews: 265, time: '3 hours', points: ['Panorama deck seating', 'Old town stop', 'Runs through the year'] },
    { id: 'leuk', title: 'Alpine thermal baths day pass', dest: 'swiss', cat: 'spa', scene: 'spa', mood: 'day', photo: 'act-leuk.webp', alt: 'Leukerbad, a Swiss village known for its thermal baths', rating: 4.5, reviews: 143, time: 'Full day', points: ['Indoor and outdoor pools', 'Mountain views', 'Towel hire available'] },
    { id: 'reef', title: 'Reef snorkelling and sandbank picnic', dest: 'maldives', cat: 'water', scene: 'maldives', mood: 'day', photo: 'act-reef.webp', alt: 'Coral reef in the Maldives from above', rating: 4.8, reviews: 377, time: '5 hours', points: ['Two reef stops', 'Picnic on a sandbank', 'Gear included'] },
    { id: 'overspa', title: 'Overwater spa ritual for two', dest: 'maldives', cat: 'spa', scene: 'spa', mood: 'dusk', photo: 'act-overspa.webp', alt: 'Sunset over a jetty in the Maldives', rating: 4.9, reviews: 118, time: '90 minutes', points: ['Private treatment room', 'Lagoon view', 'For couples or friends'] },
    { id: 'yoga', title: 'Sunrise yoga and meditation by the lagoon', dest: 'maldives', cat: 'spa', scene: 'maldives', mood: 'dawn', photo: 'act-yoga.webp', alt: 'Yoga beside the sea', rating: 4.7, reviews: 92, time: '1 hour', points: ['Mats provided', 'All levels welcome', 'Fresh juice after class'] },
    { id: 'bana', title: 'Ba Na Hills and Golden Bridge ticket', dest: 'vietnam', cat: 'theme', scene: 'bridge', mood: 'day', photo: 'act-bana.webp', alt: 'Golden Bridge at Ba Na Hills, Vietnam', rating: 4.6, reviews: 984, time: 'Full day', points: ['Cable car return', 'Golden Bridge access', 'Transfers from Da Nang can be added'] },
    { id: 'hoian', title: 'Hoi An lantern making and old town walk', dest: 'vietnam', cat: 'culture', scene: 'vietnam', mood: 'night', photo: 'act-hoian.webp', alt: 'Lantern shop in Hoi An, Vietnam', rating: 4.8, reviews: 533, time: '3 hours', points: ['Make and keep a lantern', 'Old town guide', 'Family friendly'] },
    { id: 'halong', title: 'Ha Long Bay day cruise with kayaking', dest: 'vietnam', cat: 'cruise', scene: 'vietnam', mood: 'dusk', photo: 'act-halong.webp', alt: 'Limestone island in Ha Long Bay, Vietnam', rating: 4.7, reviews: 1430, time: '10 hours', points: ['Lunch on board', 'Kayak or bamboo boat', 'Transfer from Hanoi'] }
  ]
};
