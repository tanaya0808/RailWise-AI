/**
 * RailWise AI – Structured Destination & Rail Corridor Data
 * Contains destination guides, approximate rail corridor metadata,
 * attraction opening-hour / open-day rules, and dining/accessibility metadata.
 *
 * NOTE: Train numbers, exact schedules, and live IRCTC ticket prices
 * are intentionally NOT stored or fabricated. Duration and cost figures
 * are approximate planning estimates for demonstration only.
 */

window.RAILWISE_DATA = {
  destinations: [
    {
      id: 'goa',
      name: 'Goa',
      region: 'West Coast • Konkan Rail',
      station: 'Madgaon (MAO) / Thivim (THVM)',
      plannerValue: 'Goa (Madgaon / Thivim)',
      image: 'assets/images/goa.jpg',
      bestTime: 'November to February',
      description: 'Sun-drenched Konkan coastline, Portuguese heritage churches, spice plantations, and laid-back beach shacks.',
      highlights: [
        'Basilica of Bom Jesus & Old Goa Heritage Walk',
        'Fort Aguada & Chapora sunset viewpoints',
        'Palolem & Baga coastal stretches',
        'Fontainhas Latin Quarter heritage lanes'
      ],
      corridorBaseHours: 11,
      railNote: 'Scenic Konkan Railway coastal corridor with tunnels, bridges, and lush Western Ghats views.',
      closedRules: [
        { attraction: 'Goa State Museum (Panaji)', closedDay: 0, dayName: 'Sunday' }
      ],
      openingHoursNote: 'Old Goa churches & forts generally open daytime (~9:00 AM–5:30 PM); Goa State Museum closed Sundays & public holidays (unverified live hours — confirm locally).',
      activities: {
        Adventure: ['Water sports & kayaking near Palolem / Baga', 'Dudhsagar foothills jeep & nature trail (seasonal)'],
        Food: ['Authentic Konkani fish curry / veg xacuti tasting', 'Bebinca & Goan bakery café trail in Panaji'],
        History: ['UNESCO Old Goa Churches & Se Cathedral', 'Fort Aguada ramparts & lighthouse precinct'],
        Nature: ['Mandovi sunset river cruise', 'Salim Ali Bird Sanctuary & spice plantation tour'],
        Shopping: ['Anjuna / Mapusa traditional handicraft market', 'Panaji cashew & local spice boutiques'],
        Culture: ['Fontainhas Indo-Portuguese heritage walk', 'Evening acoustic folk & coastal cultural hub']
      },
      foodPicks: {
        'Pure Vegetarian': 'Veg Xacuti, Mushroom Cafreal, Sol Kadhi, and Saraswat thali at heritage Panaji eateries',
        'Jain': 'Custom Jain-friendly Konkani thalis & fresh coastal fruit bowls near Panaji/Margao',
        'Vegan': 'Coconut-milk curries, fresh tropical smoothies, and vegan cafés in Assagao/Anjuna',
        'Street Food Explorer': 'Ros omelette, bhaji-pao breakfast stalls, and Mapusa market snacks',
        'Mild & Family-Friendly': 'Mild coconut-rice bowls, wood-fired cafés, and family beachfront dining',
        'Balanced Local & Veg/Non-Veg': 'Goan fish/prawn curry or veg xacuti, Poi bread, and coastal café platters'
      },
      localTransport: 'Pre-paid station taxis, app-based cabs (GoaMiles), or local buses; scooter rentals for solo/friends.',
      accessibilityNotes: 'Flat beachfront promenades in Miramar & Old Goa church plazas; arrange pre-booked sedan cabs for comfort.'
    },
    {
      id: 'jaipur',
      name: 'Jaipur',
      region: 'Rajasthan • Pink City',
      station: 'Jaipur Junction (JP)',
      plannerValue: 'Jaipur',
      image: 'assets/images/jaipur.jpg',
      bestTime: 'October to March',
      description: 'Majestic Rajputana forts, royal palaces, astronomical observatories, and vibrant Pink City bazaars.',
      highlights: [
        'Hawa Mahal & City Palace complex',
        'Amer Fort hilltop ramparts',
        'Jantar Mantar UNESCO Observatory',
        'Johari & Bapu Bazaar handicrafts'
      ],
      corridorBaseHours: 9,
      railNote: 'Well-connected broad-gauge hub linking Delhi, Mumbai, Ahmedabad, and Udaipur corridors.',
      closedRules: [
        { attraction: 'Albert Hall Museum', closedDay: 1, dayName: 'Monday (occasional maintenance check)' }
      ],
      openingHoursNote: 'Most Jaipur forts & palaces typically open ~9:00 AM–5:00 PM; verify evening light-show & museum hours locally before visiting.',
      activities: {
        Adventure: ['Nahargarh Fort sunrise ridge trail', 'Hot-air or jeep excursion around Amer hills'],
        Food: ['Dal Baati Churma & Ghewar heritage tasting', 'Rajasthani royal thali dinner experience'],
        History: ['Amer Fort & Sheesh Mahal guided tour', 'City Palace & Jantar Mantar Astronomical Park'],
        Nature: ['Jal Mahal lakeside promenade', 'Central Park & Nahargarh biological foothills'],
        Shopping: ['Johari Bazaar gemstones & textiles', 'Bapu Bazaar mojari footwear & block-print fabrics'],
        Culture: ['Chokhi Dhani folk dance & puppetry evening', 'Hawa Mahal heritage courtyard photo walk']
      },
      foodPicks: {
        'Pure Vegetarian': 'Traditional Rajasthani Dal Baati Churma, Ker Sangri, Pyaaz Kachori & Lassi on MI Road',
        'Jain': 'Pure Jain Rajasthani thalis (widely available in Johari Bazaar & C-Scheme)',
        'Vegan': 'Millet rotis, spiced lentil curries, and modern plant-based cafés in C-Scheme',
        'Street Food Explorer': 'MI Road Lassi, Mirchi Bada, Kulfi Falooda & Chaat at Masala Chowk',
        'Mild & Family-Friendly': 'Mild Rajasthani paneer platters, heritage courtyard cafés & sweet shops',
        'Balanced Local & Veg/Non-Veg': 'Laal Maas or royal veg thalis paired with traditional Rajasthani sweets'
      },
      localTransport: 'Jaipur Metro (Pink/Orange line), e-rickshaws in the Walled City, and cab hires for Amer Fort.',
      accessibilityNotes: 'Jantar Mantar, City Palace courtyards, and Jaipur Metro stations offer good ramp/elevator access; use car access up to Amer Fort courtyard.'
    },
    {
      id: 'manali',
      name: 'Manali',
      region: 'Himachal • Himalayan Valley',
      station: 'Chandigarh (CDG) / Kalka (KLK) + Road Transfer',
      plannerValue: 'Manali (via Chandigarh / Kalka)',
      image: 'assets/images/manali.jpg',
      bestTime: 'March to June & Oct to Jan',
      description: 'Alpine cedar forests, Beas River rapids, snow valleys, and cozy mountain cafés in Himachal Pradesh.',
      highlights: [
        'Hadimba Devi Temple in cedar woods',
        'Solang Valley snow & mountain vistas',
        'Old Manali riverside cafés & Mall Road',
        'Atal Tunnel & Sissu valley excursion'
      ],
      corridorBaseHours: 14,
      railNote: 'Note: Manali has no direct broad-gauge railway station. Travel by train to Chandigarh (CDG) or Ambala, followed by a 7–8 hr scenic Himalayan road/bus transfer.',
      closedRules: [
        { attraction: 'Rohtang Pass Corridor', closedDay: 2, dayName: 'Tuesday (weekly permit maintenance day)' }
      ],
      openingHoursNote: 'Mountain passes (Rohtang/Solang) depend on weather & Tuesday permit maintenance; confirm live road/ropeway status locally.',
      activities: {
        Adventure: ['Solang Valley ropeway & mountain trek', 'River-side walk & snow-point excursion (seasonal)'],
        Food: ['Himachali Dham & Siddu tasting', 'Artisanal trout / mountain café baking in Old Manali'],
        History: ['Hadimba Devi 16th-century pagoda temple', 'Naggar Castle & Roerich Heritage Art Estate'],
        Nature: ['Van Vihar cedar forest & Beas riverbanks', 'Jogini Waterfall scenic mountain trail'],
        Shopping: ['Mall Road Kullu shawls & woolen caps', 'Tibetan Monastery market handicrafts'],
        Culture: ['Old Manali village heritage & Vashisht hot springs', 'Himalayan folk craft museum visit']
      },
      foodPicks: {
        'Pure Vegetarian': 'Hot Siddu with ghee, Himachali Dham thali, Rajma Chawal & Mall Road vegetarian cafés',
        'Jain': 'Simple Jain-friendly North Indian meals & café snacks along Mall Road',
        'Vegan': 'Apple-cinnamon oats, Himalayan herbal teas, and Old Manali vegan bowls',
        'Street Food Explorer': 'Steaming Tibetan momos, thukpa soup, and hot roasted corn',
        'Mild & Family-Friendly': 'Warm comfort soups, Kullu apple desserts & cozy family restaurants',
        'Balanced Local & Veg/Non-Veg': 'Himachali Siddu, local grilled trout or paneer, and momos'
      },
      localTransport: 'HRTC Volvo / state buses from Chandigarh to Manali, then local taxis or auto-rickshaws around Mall Road.',
      accessibilityNotes: 'Mountain terrain involves slopes; prioritise Hadimba ground-level lawns, Van Vihar flat paths, and private cabs instead of steep treks.'
    },
    {
      id: 'kerala',
      name: 'Kerala',
      region: 'South India • Backwaters & Coast',
      station: 'Ernakulam Jn (ERS) / Alappuzha (ALLP)',
      plannerValue: 'Kerala (Kochi / Alleppey)',
      image: 'assets/images/kerala.jpg',
      bestTime: 'September to March',
      description: 'Emerald backwater canals, Fort Kochi colonial lanes, Ayurvedic wellness, and coconut-lined lagoons.',
      highlights: [
        'Alleppey backwater shikara / houseboat cruise',
        'Fort Kochi Chinese Fishing Nets & Jew Town',
        'Kathakali evening cultural performance',
        'Marari beach sunset & spice markets'
      ],
      corridorBaseHours: 16,
      railNote: 'Scenic Southern Railway coastal & backwater corridor with direct trains into Ernakulam (Kochi) and Alappuzha.',
      closedRules: [
        { attraction: 'Mattancherry Dutch Palace (Kochi)', closedDay: 5, dayName: 'Friday' }
      ],
      openingHoursNote: 'Mattancherry Palace is closed Fridays (typical hours ~10:00 AM–5:00 PM); Paradesi Synagogue closes Fridays afternoon & Saturdays (verify locally).',
      activities: {
        Adventure: ['Backwater canoeing through narrow village canals', 'Kayaking at sunrise in Punnamada Lake'],
        Food: ['Traditional Kerala Sadya on banana leaf', 'Appam & vegetable/coconut stew café experience'],
        History: ['Fort Kochi St. Francis Church & Mattancherry Palace', 'Jew Town Synagogue & spice warehouses'],
        Nature: ['Alleppey backwater houseboat day cruise', 'Kumarakom bird sanctuary & palm-lined lagoons'],
        Shopping: ['Mattancherry spice & cardamom market', 'Handloom kasavu textiles & coir crafts'],
        Culture: ['Evening Kathakali & Kalaripayattu performance', 'Fort Kochi mural art cafés']
      },
      foodPicks: {
        'Pure Vegetarian': 'Authentic Kerala Sadya, Puttu-Kadala Curry, Appam with Veg Stew & Banana Chips',
        'Jain': 'Custom Jain South Indian meals (Idli, Dosa, Appam without onion/garlic) in Ernakulam',
        'Vegan': 'Coconut-milk stews, jackfruit curries, and fresh tender coconut water',
        'Street Food Explorer': 'Pazham Pori (banana fritters), Sulaimani tea, and Fort Kochi street snacks',
        'Mild & Family-Friendly': 'Appam, mild coconut curries, and lakeside family dining',
        'Balanced Local & Veg/Non-Veg': 'Kerala Sadya, Malabar Parotta with veg/fish moilee & filter coffee'
      },
      localTransport: 'Kochi Metro, Water Metro ferries, KSRTC state water boats, and auto-rickshaws.',
      accessibilityNotes: 'Kochi Metro and Water Metro terminals are wheelchair accessible; choose day-cruises with flat boarding ramps.'
    },
    {
      id: 'udaipur',
      name: 'Udaipur',
      region: 'Rajasthan • City of Lakes',
      station: 'Udaipur City (UDZ)',
      plannerValue: 'Udaipur',
      image: 'assets/images/udaipur.jpg',
      bestTime: 'October to March',
      description: 'Shimmering Lake Pichola, marble palaces, hilltop Sajjangarh views, and romantic evening ghats.',
      highlights: [
        'City Palace Museum & Crystal Gallery',
        'Lake Pichola boat ride & Jag Mandir',
        'Bagore Ki Haveli cultural evening',
        'Saheliyon Ki Bari & Fateh Sagar Lake'
      ],
      corridorBaseHours: 11,
      railNote: 'Connected via overnight broad-gauge express corridors from Delhi, Jaipur, Mumbai, and Ahmedabad.',
      closedRules: [
        { attraction: 'Bharatiya Lok Kala Mandal (some sections)', closedDay: 0, dayName: 'Sunday schedule check advised' }
      ],
      openingHoursNote: 'City Palace & gardens generally open daytime (~9:30 AM–5:30 PM); evening Bagore Ki Haveli folk show timings vary seasonally (confirm locally).',
      activities: {
        Adventure: ['Sajjangarh Monsoon Palace sunset drive', 'Badi Lake Bahubali Hills morning viewpoint'],
        Food: ['Lakeside rooftop Mewari dinner', 'Kachori & traditional Mewari sweet tasting'],
        History: ['City Palace Museum complex', 'Jagdish Temple & historic Old City havelis'],
        Nature: ['Fateh Sagar Lake promenade walk', 'Saheliyon Ki Bari historic gardens & fountains'],
        Shopping: ['Hathi Pol miniature paintings & Pichwai art', 'Bada Bazaar silver & bandhani textiles'],
        Culture: ['Bagore Ki Haveli Dharohar folk dance show', 'Ambrai Ghat evening lake reflection stroll']
      },
      foodPicks: {
        'Pure Vegetarian': 'Mewari Dal Baati, Gatte Ki Sabzi, Mirchi Vada & lakeside vegetarian rooftop cafés',
        'Jain': 'Widely available Jain Mewari thalis around Hathi Pol & Fatehpura',
        'Vegan': 'Plant-based heritage cafés around Lal Ghat & fresh seasonal fruit platters',
        'Street Food Explorer': 'Fateh Sagar lakeside Kulhad Coffee, Dal Kachori & Pav Bhaji stalls',
        'Mild & Family-Friendly': 'Mild North Indian & Mewari courtyard meals overlooking Lake Pichola',
        'Balanced Local & Veg/Non-Veg': 'Mewari thali, lakeside café platters, and traditional sweets'
      },
      localTransport: 'Auto-rickshaws inside Old City lanes, app cabs for Sajjangarh, and scenic Lake Pichola ferries.',
      accessibilityNotes: 'Old City lanes are narrow; use lakeside battery carts or taxis, and note City Palace has partial stairs (choose ground-level courtyard tours).'
    },
    {
      id: 'varanasi',
      name: 'Varanasi',
      region: 'Uttar Pradesh • Cultural Capital',
      station: 'Varanasi Jn (BSB) / Pt. Deen Dayal Upadhyaya Jn (DDU)',
      plannerValue: 'Varanasi',
      image: 'assets/images/varanasi.jpg',
      bestTime: 'October to March',
      description: 'Timeless sunrise boat rides on the Ganga, evening Ganga Aarti, Sarnath stupas, and Banarasi silk weavers.',
      highlights: [
        'Sunrise boat ride from Assi to Manikarnika Ghat',
        'Dashashwamedh Ghat Evening Ganga Aarti',
        'Sarnath Buddhist Heritage Park & Stupa',
        'Banarasi silk weaving lanes & Kachori Gali'
      ],
      corridorBaseHours: 14,
      railNote: 'Major North-East rail junction served by high-frequency corridors from Delhi, Kolkata, Mumbai, and Lucknow.',
      closedRules: [
        { attraction: 'Sarnath Archaeological Museum', closedDay: 5, dayName: 'Friday' }
      ],
      openingHoursNote: 'Sarnath Museum is closed Fridays; morning boat rides run around sunrise and Ganga Aarti takes place after dusk (seasonal timings — verify locally).',
      activities: {
        Adventure: ['Dawn rowboat glide across the Ganga ghats', 'Walk from Assi Ghat to Dashashwamedh Ghat'],
        Food: ['Banarasi Tamatar Chaat & Malaiyyo (winter)', 'Blue Lassi & Kachori-Sabzi heritage breakfast'],
        History: ['Sarnath Dhamek Stupa & Ashoka Pillar', 'Ramnagar Fort across the Ganga'],
        Nature: ['Morning riverfront breeze at Assi Ghat', 'Peaceful Sarnath Deer Park gardens'],
        Shopping: ['Authentic handloom Banarasi silk saree showrooms', 'Vishwanath Gali brassware & wooden toys'],
        Culture: ['Evening Dashashwamedh Ghat Ganga Aarti', 'Subah-e-Banaras classical music & yoga morning']
      },
      foodPicks: {
        'Pure Vegetarian': 'Kachori Sabzi, Tamatar Chaat, Chhena Dahi Vada, Thandai & Banarasi Paan (sweet)',
        'Jain': 'Sattvic / Jain-friendly pure vegetarian eateries near Assi Ghat & Lanka',
        'Vegan': 'Fresh fruit lassi alternatives, lentil kachoris & herbal teas near Assi Ghat',
        'Street Food Explorer': 'Godowlia & Chowk heritage food walk (Malaiyyo, Lassi, Chaat)',
        'Mild & Family-Friendly': 'Clean sit-down vegetarian restaurants around Assi Ghat & Cantonment',
        'Balanced Local & Veg/Non-Veg': 'Traditional Banarasi pure-veg street classics plus Cantonment dining'
      },
      localTransport: 'E-rickshaws and cycle-rickshaws around the ghats; cabs for Sarnath (10 km away).',
      accessibilityNotes: 'Many ghats have steep stone steps; Assi Ghat and Namo Ghat offer much flatter, wheelchair-friendly riverfront ramps.'
    },
    {
      id: 'mumbai',
      name: 'Mumbai',
      region: 'Maharashtra • Coastal Metropolis',
      station: 'Mumbai CSMT / Mumbai Central (MMCT) / LTT',
      plannerValue: 'Mumbai',
      image: 'assets/images/mumbai.jpg',
      bestTime: 'November to February',
      description: 'Victorian Gothic architecture, Marine Drive ocean breeze, Elephanta Caves ferry, and iconic street food.',
      highlights: [
        'Gateway of India & Marine Drive sunset',
        'CSMT UNESCO Heritage Railway Terminus',
        'Elephanta Caves harbour ferry excursion',
        'Bandra Sea Link & Kala Ghoda Art District'
      ],
      corridorBaseHours: 10,
      railNote: 'Western & Central Railways headquarters with extensive long-distance and suburban rail connectivity.',
      closedRules: [
        { attraction: 'Elephanta Caves & Dr. Bhau Daji Lad Museum', closedDay: 1, dayName: 'Monday (Elephanta) / Wednesday (Museum)' }
      ],
      openingHoursNote: 'Elephanta Caves ferries do not operate on Mondays (and depend on sea weather); CSMVS/museums vary by holiday — verify locally.',
      activities: {
        Adventure: ['Harbour ferry ride to Elephanta Island', 'Sanjay Gandhi National Park morning nature walk'],
        Food: ['Vada Pav, Pav Bhaji & Irani café Bun Maska', 'Bandra / Fort artisanal café & seafood trail'],
        History: ['UNESCO Chhatrapati Shivaji Maharaj Terminus', 'Gateway of India & Kala Ghoda heritage buildings'],
        Nature: ['Marine Drive & Worli Sea Face oceanfront', 'Hanging Gardens & Malabar Hill view'],
        Shopping: ['Colaba Causeway street fashion & curios', 'Crawford Market & Linking Road boutiques'],
        Culture: ['Jehangir Art Gallery & CSMVS Museum', 'Prithvi Theatre café evening in Juhu']
      },
      foodPicks: {
        'Pure Vegetarian': 'Bombay Sandwich, Pav Bhaji at Girgaon Chowpatty, South Indian tiffin in Matunga',
        'Jain': 'Extensive Jain menus across South Mumbai, Chowpatty & Matunga',
        'Vegan': 'Plant-based cafés in Bandra West & Kala Ghoda',
        'Street Food Explorer': 'Vada Pav, Bhel Puri at Juhu/Chowpatty, Kulfi & Irani Chai',
        'Mild & Family-Friendly': 'Irani cafés, Matunga dosa houses & Colaba family restaurants',
        'Balanced Local & Veg/Non-Veg': 'Malvani coastal platters, Pav Bhaji & iconic Irani bakery classics'
      },
      localTransport: 'Mumbai Metro, Suburban Local Trains (avoid 8:30–10:30 AM peak), AC BEST buses, and Kaali-Peeli taxis.',
      accessibilityNotes: 'Marine Drive promenade, Kala Ghoda sidewalks, and new Mumbai Metro lines are accessible; use cabs for comfort.'
    },
    {
      id: 'delhi',
      name: 'Delhi',
      region: 'National Capital • Heritage & Metro',
      station: 'New Delhi (NDLS) / Hazrat Nizamuddin (NZM)',
      plannerValue: 'Delhi',
      image: 'assets/images/delhi.jpg',
      bestTime: 'October to March',
      description: 'Mughal monuments, tree-lined Lutyens avenues, India Gate lawns, metro convenience, and Chandni Chowk flavours.',
      highlights: [
        'Red Fort & Chandni Chowk heritage lanes',
        'Humayun’s Tomb & Qutub Minar UNESCO sites',
        'India Gate & Kartavya Path evening stroll',
        'Dilli Haat crafts & Connaught Place'
      ],
      corridorBaseHours: 12,
      railNote: 'India’s central rail hub linking Rajdhani, Shatabdi, and Vande Bharat corridors nationwide.',
      closedRules: [
        { attraction: 'Red Fort & Lotus Temple & National Museum', closedDay: 1, dayName: 'Monday' }
      ],
      openingHoursNote: 'Red Fort, Akshardham, Lotus Temple & National Museum are closed Mondays; UNESCO tombs generally open sunrise to sunset (verify locally).',
      activities: {
        Adventure: ['Heritage cycle/rickshaw tour of Old Delhi', 'Hauz Khas Deer Park & fort ruin trail'],
        Food: ['Chandni Chowk Paranthe Wali Gali & Chaat', 'Connaught Place & Khan Market culinary walk'],
        History: ['Humayun’s Tomb & Qutub Minar complex', 'Red Fort (closed Mondays) & India Gate'],
        Nature: ['Lodhi Gardens morning heritage walk', 'Sunder Nursery botanical & Mughal park'],
        Shopping: ['Dilli Haat INA regional crafts', 'Janpath & Sarojini / Khan Market'],
        Culture: ['Akshardham cultural complex (closed Mondays)', 'National Crafts Museum & Connaught Place']
      },
      foodPicks: {
        'Pure Vegetarian': 'Chole Bhature, Paranthe Wali Gali, Aloo Tikki Chaat & North Indian thalis',
        'Jain': 'Jain-friendly Old Delhi & Connaught Place vegetarian restaurants',
        'Vegan': 'Plant-based cafés in Hauz Khas, Khan Market & Sunder Nursery',
        'Street Food Explorer': 'Old Delhi Dahi Bhalla, Jalebi, Momos at Majnu Ka Tila & Chaat',
        'Mild & Family-Friendly': 'Connaught Place family diners & Dilli Haat regional food stalls',
        'Balanced Local & Veg/Non-Veg': 'Mughlai & North Indian classics, Chole Bhature & street chaat'
      },
      localTransport: 'Delhi Metro (fast, air-conditioned, connects almost every monument), e-rickshaws, and app cabs.',
      accessibilityNotes: 'Delhi Metro, Humayun’s Tomb, Sunder Nursery, and Kartavya Path offer high wheelchair and senior accessibility.'
    }
  ],

  /**
   * Extra corridors for popular Indian cities typed by users
   */
  extraCorridors: {
    agra: {
      name: 'Agra',
      station: 'Agra Cantt (AGC)',
      corridorBaseHours: 8,
      railNote: 'Fast broad-gauge trunk corridor connecting Delhi, Jaipur, and Central India.',
      closedRules: [{ attraction: 'Taj Mahal', closedDay: 5, dayName: 'Friday' }]
    },
    amritsar: {
      name: 'Amritsar',
      station: 'Amritsar Jn (ASR)',
      corridorBaseHours: 9,
      railNote: 'Direct northern express corridor via Ambala and Jalandhar.',
      closedRules: []
    },
    rishikesh: {
      name: 'Rishikesh',
      station: 'Yog Nagari Rishikesh (YNRK) / Haridwar (HW)',
      corridorBaseHours: 8,
      railNote: 'Connected via Haridwar Jn and Yog Nagari Rishikesh railhead.',
      closedRules: []
    },
    darjeeling: {
      name: 'Darjeeling',
      station: 'New Jalpaiguri (NJP) + Toy Train / Hill Cab',
      corridorBaseHours: 16,
      railNote: 'Arrive at New Jalpaiguri (NJP), then take a 3–4 hr hill transfer or Darjeeling Himalayan Toy Train.',
      closedRules: []
    },
    mysuru: {
      name: 'Mysuru',
      station: 'Mysuru Jn (MYS)',
      corridorBaseHours: 8,
      railNote: 'Smooth rail link via Bengaluru / Chennai corridors.',
      closedRules: [{ attraction: 'Mysuru Zoo', closedDay: 2, dayName: 'Tuesday' }]
    }
  }
};
