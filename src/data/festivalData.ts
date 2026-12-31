export interface FoodSlide {
  image: string;
  imageAlt: string;
  servingStyle: string;
  focalPosition?: string;
}

export interface FoodCategory {
  id: string;
  indexLabel: string;
  name: string;
  bengaliSub: string;
  clusterLabel: string;
  tastingLabel: string;
  shortCaption: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  focalPosition?: string;
  slides: FoodSlide[];
}

export interface SingerProfile {
  id: number;
  slotLabel: string;
  name: string;
  genre: string;
  dayLabel: string;
  nightNumber: number;
  statusNote: string;
  photoUrl?: string;
}

export interface FestivalConfig {
  name: string;
  tagline: string;
  taglineEnglish: string;
  city: string;
  monthYear: string;
  datesStatus: string;
  timingsStatus: string;
  venueName: string;
  mapsDestination: string;
  ticketsLive: boolean;
  ticketPartnerName: string;
  ticketPartnerUrl: string;
  ticketPriceNote: string;
  contactPhone: string;
  contactEmail: string;
  whatsappNumber: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookPage: string;
  facebookUrl: string;
  singers: SingerProfile[];
}

export const IMAGES = {
  // New contemporary Indian folk-art & editorial scenes
  heroFolkComposition: '/src/assets/images/hero_kolkata_folk_art_1798706852020.jpg',
  cookingWorkshop: '/src/assets/images/cooking_class_workshop_1798706853020.jpg',
  cookingSpices: '/src/assets/images/cooking_spices_flatlay_1798706853885.jpg',
  carnivalGoldenDusk: '/src/assets/images/carnival_golden_dusk_1798706855452.jpg',
  // Bespoke culinary scenes
  heroFeast: '/src/assets/images/hero_miniature_feast_1797932418992.jpg',
  heroPuchka: '/src/assets/images/hero_floating_puchka_1797932419095.jpg',
  bengaliThali: '/src/assets/images/food_bengali_thali_1797932417729.jpg',
  mughlaiGrill: '/src/assets/images/food_mughlai_grill_1797932421000.jpg',
  mishtiChai: '/src/assets/images/food_mishti_chai_1797932421147.jpg',
  concertStage: '/src/assets/images/concert_festival_stage_1797932421229.jpg',
  // Joyful miniature food photos
  miniBurgersHand: '/assets/carnival/mini_burgers_hand.jpg',
  miniSliderBite: '/assets/carnival/mini_slider_bite.jpg',
  miniTrayMeal: '/assets/carnival/mini_tray_meal.jpg',
  mishtiCalcuttaArt: '/assets/carnival/mishti_calcutta_art.jpg',
  miniPastriesPastel: '/assets/carnival/mini_pastries_pastel.jpg',
  miniFoodCartGlow: '/assets/carnival/mini_food_cart_glow.jpg',
  miniChaatFlatlay: '/assets/carnival/mini_chaat_flatlay.jpg',
  kolkataFolkFoodArt: '/src/assets/images/kolkata_folk_food_art_1797933944300.jpg',
  // Official Mukh e Rochok uploaded circular emblem logo
  officialLogo: '/assets/aistudio/Screenshot_2026-12-24_155012_56d6f697.png',
  // Official Mukh e Rochok transparent teardrop pin logo for map marker
  mukheRochokLogo: '/assets/carnival/mukhe_rochok_pin.png',
  // All-India regional dishes
  indiaPunjabi: '/src/assets/images/india_punjabi_feast_1797938708619.jpg',
  indiaNepali: '/src/assets/images/india_nepali_momos_1797938708622.jpg',
  indiaMaharashtrian: '/src/assets/images/india_maharashtrian_vadapav_1797938710244.jpg',
  indiaSouth: '/src/assets/images/india_south_dosa_1797938710024.jpg',
  indiaMishti: '/src/assets/images/india_mishti_sweets_1797938710839.jpg',
  indiaDoi: '/src/assets/images/india_terracotta_doi_1797938710561.jpg',
  indiaSpicy: '/src/assets/images/india_spicy_chaat_1797938711529.jpg',
} as const;

export interface IndiaDish {
  id: string;
  regionTag: string;
  dishTitle: string;
  tastingNote: string;
  flavourNote: string;
  image: string;
  imageAlt: string;
}

export const ALL_INDIA_DISHES: IndiaDish[] = [
  {
    id: 'dish-punjabi',
    regionTag: 'Punjabi',
    dishTitle: 'Amritsari Kulcha & Paneer Tikka',
    tastingNote: 'Butter-glazed mini kulchas, smoky tandoori tikka & creamy dal makhani.',
    flavourNote: 'Rich · Smoky Butter',
    image: IMAGES.indiaPunjabi,
    imageAlt: 'Butter-brushed miniature Amritsari kulchas with tandoori paneer skewers and copper bowl of creamy dal makhani',
  },
  {
    id: 'dish-bengali',
    regionTag: 'Bengali',
    dishTitle: 'Luchi, Kosha Mangsho & Bhetki Fry',
    tastingNote: 'Golden puffed luchis, slow-braised kosha, crisp bhetki fry & chingri malai.',
    flavourNote: 'Bangaliana Heritage',
    image: IMAGES.bengaliThali,
    imageAlt: 'Antique Bengali kansa brass thali with puffed luchis, kosha mangsho, and diamond bhetki fish fry',
  },
  {
    id: 'dish-mughlai',
    regionTag: 'Mughlai & Nawab',
    dishTitle: 'Copper-Handi Biryani & Galouti',
    tastingNote: 'Fragrant saffron Kolkata dum biryani, smoky seekh & melt-in-mouth kebabs.',
    flavourNote: 'Royal Saffron & Spice',
    image: IMAGES.mughlaiGrill,
    imageAlt: 'Royal saffron Kolkata dum biryani in hammered copper handi beside spiced galouti kebab',
  },
  {
    id: 'dish-chinese',
    regionTag: 'Indo-Chinese',
    dishTitle: 'Tangra Wok Noodles & Crispy Bites',
    tastingNote: 'Wok-tossed chilli garlic bites, sizzling skewers & crispy spring rolls.',
    flavourNote: 'Sizzling Tangra Wok',
    image: IMAGES.miniFoodCartGlow,
    imageAlt: 'Illuminated miniature street food cart glowing with warm lights, skewers, and hot wok snacks',
  },
  {
    id: 'dish-nepali',
    regionTag: 'Nepali',
    dishTitle: 'Himalayan Steamed Jhol Momos',
    tastingNote: 'Delicate hand-pleated bamboo steamer momos with fiery sesame tomato jhol.',
    flavourNote: 'Steamy · Chilli Sesame',
    image: IMAGES.indiaNepali,
    imageAlt: 'Steaming bamboo basket of hand-pleated Nepali momos beside spiced sesame jhol and chilli oil',
  },
  {
    id: 'dish-maharashtrian',
    regionTag: 'Maharashtrian',
    dishTitle: 'Mumbai Vada Pav Sliders & Bhaji',
    tastingNote: 'Buttered mini pav cradling spiced batata vada, red garlic chutney & green chilli.',
    flavourNote: 'Garlicky · Street Crunch',
    image: IMAGES.indiaMaharashtrian,
    imageAlt: 'Miniature Maharashtrian vada pav sliders topped with fiery garlic chutney and green chillies on brass plate',
  },
  {
    id: 'dish-south-indian',
    regionTag: 'South Indian',
    dishTitle: 'Mini Masala Dosa & Ghee Podi Idli',
    tastingNote: 'Crisp banana-leaf dosa cones, button podi idlis, medu vada & triple chutneys.',
    flavourNote: 'Crisp · Tangy Chutneys',
    image: IMAGES.indiaSouth,
    imageAlt: 'Fresh green banana leaf with crisp mini masala dosa cone, ghee podi idlis, medu vada, and colourful chutneys',
  },
  {
    id: 'dish-mishti',
    regionTag: 'Mishti',
    dishTitle: 'Rasgulla, Kesar Jalebi & Sandesh',
    tastingNote: 'Spongy syrupy rasgullas, crisp golden jalebis, nolen gur sandesh & gulab jamun.',
    flavourNote: 'Warm · Syrupy Sweet',
    image: IMAGES.indiaMishti,
    imageAlt: 'Gleaming brass platter of Bengali rasgullas, golden mini jalebis, nolen gur sandesh, and gulab jamuns',
  },
  {
    id: 'dish-chai',
    regionTag: 'Chai',
    dishTitle: 'Matir Bhar Kulhad Masala Chai',
    tastingNote: 'High-pour frothy cardamom-ginger tea steamed in painted terracotta kulhads.',
    flavourNote: 'Steaming · Cardamom Brew',
    image: IMAGES.mishtiChai,
    imageAlt: 'Brass kettle pouring frothy masala chai into earthen matir bhar cups beside golden jalebis',
  },
  {
    id: 'dish-doi',
    regionTag: 'Doi',
    dishTitle: 'Earthen Pot Saffron Mishti Doi',
    tastingNote: 'Velvety caramelised sweet curd set in clay pots with pistachio & saffron strands.',
    flavourNote: 'Chilled · Caramel Clay',
    image: IMAGES.indiaDoi,
    imageAlt: 'Terracotta clay pots of creamy caramelised mishti doi topped with saffron, pistachios, and rose petals',
  },
  {
    id: 'dish-spicy',
    regionTag: 'Spicy',
    dishTitle: 'Fiery Puchka & Chilli Chaat Shots',
    tastingNote: 'Crunchy puchkas, tangy mint-chilli pani shots & zesty pomegranate papdi chaat.',
    flavourNote: 'Extra Spicy · Tangy Pop',
    image: IMAGES.indiaSpicy,
    imageAlt: 'Crisp Indian puchkas beside brass shots of fiery mint-chilli water and pomegranate sev papdi chaat',
  },
];

export interface GalleryStripItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  alt: string;
}

export const MINIATURE_GALLERY_STRIP: GalleryStripItem[] = [
  {
    id: 'gal-chaat',
    image: IMAGES.miniChaatFlatlay,
    title: 'Colourful Chaat & Spice Bowls',
    caption: 'Tiny woven baskets & chutney pots',
    alt: 'Overhead bright turquoise wooden table with miniature baskets of puchka chaat and vibrant spice bowls',
  },
  {
    id: 'gal-cart',
    image: IMAGES.miniFoodCartGlow,
    title: 'Glowing Miniature Food Cart',
    caption: 'Skewers, street snacks & mela lights',
    alt: 'Illuminated miniature street food cart with striped awning, tiny stools, and warm fairy lights',
  },
  {
    id: 'gal-tray',
    image: IMAGES.miniTrayMeal,
    title: 'Pocket-Sized Slider & Fries',
    caption: 'Fingertip-scale tasting portions',
    alt: 'Fingers holding a tiny wooden tray with a miniature double burger and cup of crispy fries',
  },
  {
    id: 'gal-burgers',
    image: IMAGES.miniBurgersHand,
    title: 'One-Bite Street Sliders',
    caption: 'Bite-sized joy in every palm',
    alt: 'Hand holding a tiny cheeseburger above a bright mound of colourful miniature sliders',
  },
  {
    id: 'gal-pastries',
    image: IMAGES.miniPastriesPastel,
    title: 'Jewel-Like Mini Desserts',
    caption: 'Sweet pastel tasting bites',
    alt: 'Overhead pastel studio layout of colourful miniature berry cakes and layered pastries',
  },
  {
    id: 'gal-calcutta',
    image: IMAGES.bengaliThali,
    title: 'Bengali Kansa Thali',
    caption: 'Classic Kolkata flavours in miniature',
    alt: 'Traditional Bengali kansa brass thali with puffed luchis, kosha mangsho, and fish fry',
  },
  {
    id: 'gal-dosa',
    image: IMAGES.indiaSouth,
    title: 'Banana-Leaf Mini Tiffin',
    caption: 'Crisp dosa cones & trio of chutneys',
    alt: 'Crisp mini masala dosa cone with button podi idli and colourful chutneys on banana leaf',
  },
  {
    id: 'gal-doi',
    image: IMAGES.indiaDoi,
    title: 'Terracotta Mishti Doi',
    caption: 'Caramelised sweet curd in clay pots',
    alt: 'Clay pots of saffron caramelised mishti doi topped with pistachios',
  },
];

export interface JournalPage {
  id: string;
  chapter: string;
  bengaliWord: string;
  title: string;
  lead: string;
  body: string;
  details: string[];
  image: string;
  imageAlt: string;
  accentColor: string;
  targetSection: string;
  ctaLabel: string;
}

export const JOURNAL_PAGES: JournalPage[] = [
  {
    id: 'page-story',
    chapter: 'Chapter 01 · The Idea',
    bengaliWord: 'ছোটো কামড়',
    title: 'Why Miniature Food?',
    lead: 'Because one plate is never enough when India brings so many traditions to Kolkata.',
    body: 'Instead of filling up after a single dish, Mukh এ Rochok invites visitors to sample regional classics in thoughtfully crafted tasting portions—savouring street chaat, heirloom Bengali gravies, Himalayan momos, and clay-pot desserts in one evening.',
    details: [
      'Shareable tasting portions designed for curious palates',
      'Curated representation from regional Indian kitchens',
      'Family-friendly pacing across open-air food avenues',
    ],
    image: IMAGES.miniChaatFlatlay,
    imageAlt: 'Overhead spread of colourful miniature Indian street chaat baskets and chutney bowls',
    accentColor: '#C93635',
    targetSection: 'food-gallery',
    ctaLabel: 'Discover Food',
  },
  {
    id: 'page-music',
    chapter: 'Chapter 02 · Live Stage',
    bengaliWord: 'সুর ও উৎসব',
    title: 'Music Under Kolkata Skies',
    lead: 'Live acoustic warmth, folk rhythms, and energetic concert evenings.',
    body: 'As daylight shifts into golden hour, the central performance stage comes alive. Visitors drift between glowing food pavilions and open-air viewing lawns as curated live acts set the mood. Official performer lineups and schedule slots will be announced soon.',
    details: [
      'Dedicated central concert stage with audience viewing lawn',
      'Blend of soulful melody, folk traditions & contemporary live energy',
      'Artist lineup and performance timings to be announced',
    ],
    image: IMAGES.concertStage,
    imageAlt: 'Open-air evening festival stage with warm golden lights and joyful audience in Kolkata',
    accentColor: '#E9AE32',
    targetSection: 'concert',
    ctaLabel: 'Experience the Concert',
  },
  {
    id: 'page-classes',
    chapter: 'Chapter 03 · Hands-On Craft',
    bengaliWord: 'রান্নার আসর',
    title: 'Learn. Cook. Celebrate.',
    lead: 'Step behind the counter for guided miniature cooking sessions and spice talks.',
    body: 'Our dedicated workshop pavilion brings food lovers closer to technique—exploring spice roasting, street-food plating, miniature Bengali sweets, and regional dough craft. Workshop schedules, instructors, and participation details will be released soon.',
    details: [
      'Interactive live demonstration & hands-on workshop pavilion',
      'Focus on regional spices, plating aesthetics & heirloom craft',
      'Schedules, guest chefs & registration details coming soon',
    ],
    image: IMAGES.cookingWorkshop,
    imageAlt: 'Warm golden-hour outdoor Indian cooking class workshop with spices and brass cookware',
    accentColor: '#286B50',
    targetSection: 'cooking-classes',
    ctaLabel: 'Explore Cooking Classes',
  },
  {
    id: 'page-carnival',
    chapter: 'Chapter 04 · Carnival Spirit',
    bengaliWord: 'মেলার আনন্দ',
    title: 'Kolkata’s Contemporary Mela',
    lead: 'Marigolds, brass lamps, adda corners, and joyful family memories.',
    body: 'Inspired by the warmth of neighbourhood melas and modern editorial design, the festival ground weaves together food lanes, craft pavilions, storytelling corners, and dusk lantern trails at City Square Ground, New Town.',
    details: [
      'Crafted bamboo pavilions & warm festive evening lighting',
      'Relaxed seating courts for families, friends & seniors',
      'Provisional venue layout open for visitor & sponsor preview',
    ],
    image: IMAGES.carnivalGoldenDusk,
    imageAlt: 'Open-air Kolkata bamboo canopy carnival decorated with marigolds and terracotta lamps at golden hour',
    accentColor: '#BD6845',
    targetSection: 'carnival',
    ctaLabel: 'Explore the Carnival',
  },
];

export interface CookingTheme {
  id: string;
  tag: string;
  title: string;
  summary: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
}

export const COOKING_THEMES: CookingTheme[] = [
  {
    id: 'theme-spices',
    tag: 'Theme 01',
    title: 'Regional Spice Tempering & Masalas',
    summary:
      'Discover how panch phoron, roasted cumin, and regional spice blends shape signature Indian street and heirloom aromas.',
    focusPoints: ['Dry-roasting whole aromatics', 'Building balanced chutney bases', 'Paring spices for miniature portions'],
    image: IMAGES.cookingSpices,
    imageAlt: 'Overhead flatlay of brass spice bowls, mortar and pestle, and rolling pin on cream linen',
  },
  {
    id: 'theme-street',
    tag: 'Theme 02',
    title: 'Miniature Street-Food Plating',
    summary:
      'Learn how crisp textures, layered chutneys, and compact vessels transform familiar snacks into expressive tasting bites.',
    focusPoints: ['Balancing crunch and temperature', 'Serving in earthen & brass vessels', 'Quick-assembly finishing touches'],
    image: IMAGES.heroPuchka,
    imageAlt: 'Crisp miniature puchkas garnished with pomegranate and mint on brass shot cups',
  },
  {
    id: 'theme-mishti',
    tag: 'Theme 03',
    title: 'Artisanal Sweets & Clay-Pot Craft',
    summary:
      'Explore the patience behind traditional reductions, cardamom-scented syrups, and classic Bengali sweet-making artistry.',
    focusPoints: ['Syrup & reduction texture control', 'Garnishing with saffron & nuts', 'Terracotta cooling traditions'],
    image: IMAGES.indiaMishti,
    imageAlt: 'Brass platter of Bengali rasgullas, golden jalebis, and nolen gur sandesh',
  },
  {
    id: 'theme-dough',
    tag: 'Theme 04',
    title: 'Hand-Pleated Dumplings & Flatbreads',
    summary:
      'Practice rolling, folding, and shaping bite-sized steamed momos, crisp mini kulchas, and delicate puffed breads.',
    focusPoints: ['Dough hydration & resting basics', 'Simple pleating patterns', 'Even heat for small-scale cooking'],
    image: IMAGES.indiaNepali,
    imageAlt: 'Bamboo steamer of hand-pleated Nepali momos with sesame tomato jhol',
  },
];

export interface CarnivalAttraction {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CARNIVAL_ATTRACTIONS: CarnivalAttraction[] = [
  {
    id: 'attr-pavilion',
    title: 'Lantern-Lit Food Avenues',
    category: 'Evening Atmosphere',
    description: 'Stroll beneath bamboo canopies, marigold garlands, and warm glowing bulbs linking each regional food lane.',
    image: IMAGES.carnivalGoldenDusk,
    imageAlt: 'Golden dusk outdoor bamboo pavilion carnival in Kolkata with marigolds and terracotta lamps',
  },
  {
    id: 'attr-adda',
    title: 'Chai & Cultural Adda Courts',
    category: 'Social Corners',
    description: 'Shaded seating hubs designed for lingering conversations over kulhad chai, small bites, and acoustic sets.',
    image: IMAGES.mishtiChai,
    imageAlt: 'Brass kettle pouring frothy masala chai into clay kulhads beside sweet jalebis',
  },
  {
    id: 'attr-craft',
    title: 'Folk Art & Visual Installations',
    category: 'Kolkata Heritage',
    description: 'Contemporary patachitra-inspired backdrops and handmade textile accents celebrating West Bengal’s visual craft.',
    image: IMAGES.kolkataFolkFoodArt,
    imageAlt: 'Contemporary Kolkata folk-art inspired celebration of food and heritage',
  },
  {
    id: 'attr-carts',
    title: 'Miniature Cart Showcase',
    category: 'Interactive Discovery',
    description: 'Charming boutique carts serving crisp skewers, chaat cones, and plated bite-sized snacks for families and youth.',
    image: IMAGES.miniFoodCartGlow,
    imageAlt: 'Glowing miniature street food cart with warm lights and snacks',
  },
];

export interface SponsorOpportunity {
  id: string;
  tier: string;
  title: string;
  description: string;
  highlights: string[];
}

export const SPONSOR_OPPORTUNITIES: SponsorOpportunity[] = [
  {
    id: 'sp-title',
    tier: 'Flagship Partnership',
    title: 'Festival & Main Stage Partner',
    description: 'Lead visibility across the central entrance arch, main concert stage backdrop, and event communication.',
    highlights: ['Main gate & stage branding presence', 'On-ground hospitality & showcase lounge', 'Co-branded digital storytelling'],
  },
  {
    id: 'sp-pavilion',
    tier: 'Zone Association',
    title: 'Food Zone & Workshop Pavilion Partner',
    description: 'Associate your brand with curated regional food avenues or the hands-on miniature cooking workshop pavilion.',
    highlights: ['Named zone signage & archway accents', 'Interactive sampling & demonstration slot', 'Editorial spotlight across festival guide'],
  },
  {
    id: 'sp-experience',
    tier: 'Brand Activation',
    title: 'Hospitality, Beverage & Craft Partner',
    description: 'Bring memorable tactile experiences to visitors through chai lounges, hydration kiosks, or cultural adda zones.',
    highlights: ['Custom activation booth footprint', 'Visitor engagement & takeaway placement', 'Inclusion on the festival ground plan'],
  },
];

export type GroundZoneCategory =
  | 'gate'
  | 'food'
  | 'stage'
  | 'workshop'
  | 'circulation'
  | 'sponsor'
  | 'service';

export interface GroundPlanZone {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  category: GroundZoneCategory;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  visitorNote: string;
  sponsorNote: string;
  showSubGrid?: boolean;
  subCols?: number;
  subRows?: number;
}

// PROVISIONAL CONCEPTUAL LAYOUT — Editable placeholder geometry pending finalized site plan
export const GROUND_PLAN_ZONES: GroundPlanZone[] = [
  {
    id: 'main-entrance',
    code: 'G1',
    label: 'Main Entrance & Welcome Arch',
    shortLabel: 'Main Entrance',
    category: 'gate',
    x: 42,
    y: 486,
    w: 185,
    h: 58,
    color: '#C93635',
    visitorNote: 'Primary pedestrian entry off New Town plaza with digital pass scanning and welcome signage.',
    sponsorNote: 'High-visibility arrival archway suitable for flagship title-partner branding and welcome Totems.',
  },
  {
    id: 'main-exit',
    code: 'G2',
    label: 'Main Exit & Dispersal Gate',
    shortLabel: 'Main Exit',
    category: 'gate',
    x: 690,
    y: 486,
    w: 170,
    h: 58,
    color: '#992726',
    visitorNote: 'Dedicated one-way exit corridor guiding families smoothly toward drop-off and transport bays.',
    sponsorNote: 'Farewell branding strip and take-home souvenir / coupon distribution opportunity.',
  },
  {
    id: 'help-desk',
    code: 'I1',
    label: 'Information, Ticketing & Help Desk',
    shortLabel: 'Info & Help Desk',
    category: 'service',
    x: 248,
    y: 472,
    w: 158,
    h: 64,
    color: '#286B50',
    visitorNote: 'Assistance for pass holders, lost-and-found, accessibility queries, and festival schedules.',
    sponsorNote: 'Co-branded visitor map handout stand and digital QR guide point.',
  },
  {
    id: 'facilities-firstaid',
    code: 'F1',
    label: 'Facilities, Drinking Water & First Aid',
    shortLabel: 'Facilities & First Aid',
    category: 'service',
    x: 426,
    y: 472,
    w: 242,
    h: 64,
    color: '#286B50',
    visitorNote: 'Clean washrooms, drinking water stations, family rest corner, and staffed First Aid post.',
    sponsorNote: 'Hydration partner branding opportunity near drinking water refill points.',
  },
  {
    id: 'food-zone-west',
    code: 'FZ-A',
    label: 'Food Stall Zone A · Regional & Street Bites',
    shortLabel: 'Food Zone A',
    category: 'food',
    x: 42,
    y: 120,
    w: 222,
    h: 280,
    color: '#E9AE32',
    visitorNote: 'Curated stall rows featuring miniature street chaat, regional thalis, and savoury favourites.',
    sponsorNote: 'Overhead bunting arches, menu-board fascia strips, and named lane sponsorship options.',
    showSubGrid: true,
    subCols: 2,
    subRows: 4,
  },
  {
    id: 'food-zone-east',
    code: 'FZ-B',
    label: 'Food Stall Zone B · Grills, Mishti & Chai',
    shortLabel: 'Food Zone B',
    category: 'food',
    x: 654,
    y: 120,
    w: 206,
    h: 280,
    color: '#E9AE32',
    visitorNote: 'Dedicated lane for live skewers, earthen-pot sweets, desserts, and hot kulhad beverages.',
    sponsorNote: 'Ideal placement for beverage, dairy, spice, and culinary appliance brand integration.',
    showSubGrid: true,
    subCols: 2,
    subRows: 4,
  },
  {
    id: 'concert-stage',
    code: 'STG',
    label: 'Concert & Performance Stage',
    shortLabel: 'Concert Stage',
    category: 'stage',
    x: 312,
    y: 42,
    w: 294,
    h: 98,
    color: '#C93635',
    visitorNote: 'Elevated main stage hosting live music, cultural showcases, and evening celebrations.',
    sponsorNote: 'Prime central stage LED frame, wing banners, and presenter announcement rights.',
  },
  {
    id: 'audience-lawn',
    code: 'AUD',
    label: 'Open-Air Audience Viewing Area',
    shortLabel: 'Audience Area',
    category: 'stage',
    x: 300,
    y: 158,
    w: 318,
    h: 162,
    color: '#F4D77E',
    visitorNote: 'Spacious open viewing zone with sightlines to the stage and relaxed perimeter seating.',
    sponsorNote: 'Hospitality zone placement along lateral sightlines without obstructing the stage.',
  },
  {
    id: 'cooking-workshop',
    code: 'WKS',
    label: 'Cooking Class & Workshop Pavilion',
    shortLabel: 'Cooking Classes',
    category: 'workshop',
    x: 312,
    y: 344,
    w: 294,
    h: 92,
    color: '#469B70',
    visitorNote: 'Shaded interactive pavilion for live demonstrations, spice sessions, and miniature plating craft.',
    sponsorNote: 'Strong alignment for cookware, kitchen-appliance, oil, spice, and grocery partners.',
  },
  {
    id: 'sponsor-zone-north',
    code: 'SP-1',
    label: 'Sponsor & Branding Pavilion (Flank)',
    shortLabel: 'Sponsor Zone 1',
    category: 'sponsor',
    x: 42,
    y: 42,
    w: 222,
    h: 60,
    color: '#BD6845',
    visitorNote: 'Interactive brand showcase booths and curated product discovery kiosks beside the main lawn.',
    sponsorNote: 'Premium footfall pavilion adjacent to the concert lawn and Food Zone A entry.',
  },
  {
    id: 'sponsor-zone-south',
    code: 'SP-2',
    label: 'Sponsor & Partner Lounge (East)',
    shortLabel: 'Sponsor Zone 2',
    category: 'sponsor',
    x: 654,
    y: 42,
    w: 206,
    h: 60,
    color: '#BD6845',
    visitorNote: 'Partner activation showcase area linking the main stage flank to Food Zone B.',
    sponsorNote: 'Dedicated hospitality, media wall, and VIP partner engagement lounge.',
  },
  {
    id: 'circulation-path',
    code: 'CIR',
    label: 'Visitor Circulation Pathways & Emergency Lanes',
    shortLabel: 'Walkways & Safety Route',
    category: 'circulation',
    x: 42,
    y: 416,
    w: 818,
    h: 40,
    color: '#D8C7A6',
    visitorNote: 'Wide step-free pedestrian spine connecting both food lanes, workshop pavilion, and audience lawn.',
    sponsorNote: 'Directional totems and clean wayfinding poles keep brand touchpoints legible without clutter.',
  },
];

export const DEFAULT_SINGERS: SingerProfile[] = [
  {
    id: 1,
    slotLabel: 'Stage Slot 01',
    name: 'Artist Announcement Coming Soon',
    genre: 'Opening Gala & Festive Folk',
    dayLabel: 'Evening Programme · Slot 1',
    nightNumber: 1,
    statusNote: 'Official lineup to be revealed',
  },
  {
    id: 2,
    slotLabel: 'Stage Slot 02',
    name: 'Artist Announcement Coming Soon',
    genre: 'Bengali Folk & Acoustic Adda',
    dayLabel: 'Evening Programme · Slot 2',
    nightNumber: 2,
    statusNote: 'Official lineup to be revealed',
  },
  {
    id: 3,
    slotLabel: 'Stage Slot 03',
    name: 'Artist Announcement Coming Soon',
    genre: 'Contemporary Melody & Live Band',
    dayLabel: 'Evening Programme · Slot 3',
    nightNumber: 3,
    statusNote: 'Official lineup to be revealed',
  },
  {
    id: 4,
    slotLabel: 'Stage Slot 04',
    name: 'Artist Announcement Coming Soon',
    genre: 'Indie Fusion & Percussion',
    dayLabel: 'Evening Programme · Slot 4',
    nightNumber: 4,
    statusNote: 'Official lineup to be revealed',
  },
  {
    id: 5,
    slotLabel: 'Stage Slot 05',
    name: 'Artist Announcement Coming Soon',
    genre: 'Soulful Vocals & Finale Set',
    dayLabel: 'Evening Programme · Slot 5',
    nightNumber: 5,
    statusNote: 'Official lineup to be revealed',
  },
  {
    id: 6,
    slotLabel: 'Stage Slot 06',
    name: 'Guest Ensemble To Be Announced',
    genre: 'Cultural Showcase & Live Rhythm',
    dayLabel: 'Special Cultural Slot',
    nightNumber: 2,
    statusNote: 'Official lineup to be revealed',
  },
];

export const DEFAULT_CONFIG: FestivalConfig = {
  name: 'Mukh এ Rochok',
  tagline: 'Chhoto Chhoto Khabar, Boro Boro Anondo!',
  taglineEnglish: 'Little bites, big happiness!',
  city: 'Kolkata, West Bengal, India',
  monthYear: 'Dates To Be Announced',
  datesStatus: 'Official Dates & Schedule Coming Soon',
  timingsStatus: 'Miniature Food, Live Music, Cooking Classes & Carnival',
  venueName: 'City Square Ground / Clock Tower Ground (Action Area I, New Town)',
  mapsDestination:
    'City Square Ground, HFM5+2C6, BG Block, Action Area I, New Town, Kolkata, West Bengal 700163, India',
  ticketsLive: false,
  ticketPartnerName: 'Official Ticket Booking Partner (Coming Soon)',
  ticketPartnerUrl: '',
  ticketPriceNote: 'Pass categories and ticket pricing will be announced soon',
  contactPhone: '+91 98300 00000',
  contactEmail: 'hello@greatindianminiaturefoodfest.in',
  whatsappNumber: '919830000000',
  instagramHandle: '@greatindianminiaturefoodfest',
  instagramUrl: 'https://instagram.com/',
  facebookPage: 'Great Indian Miniature Food Festival Kolkata',
  facebookUrl: 'https://facebook.com/',
  singers: DEFAULT_SINGERS,
};

export const FOOD_CATEGORIES: FoodCategory[] = [
  {
    id: 'indian-street-food',
    indexLabel: '01',
    name: 'Indian Street Food',
    bengaliSub: 'Puchka & Chaat Goli',
    clusterLabel: 'Street Classics',
    tastingLabel: 'Bite-Sized Servings',
    shortCaption: 'Crisp puchkas, papdi chaat, mini kathi rolls & golden shingaras.',
    highlights: ['Puchka Shots', 'Papdi Chaat', 'Mini Kathi Rolls', 'Flaky Samosas'],
    image: IMAGES.miniChaatFlatlay,
    imageAlt: 'Colourful miniature street chaat baskets surrounded by vibrant spice and chutney bowls on bright blue wood',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.miniChaatFlatlay,
        imageAlt: 'Overhead turquoise table spread with woven baskets of crispy chaat and colourful chutney bowls',
        servingStyle: 'Rainbow Chaat & Spice Bowls',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.heroPuchka,
        imageAlt: 'Crisp royal Kolkata puchkas balanced with ruby pomegranate and emerald mint chutney on brushed brass',
        servingStyle: 'Brass Shot Royal Puchka',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Hammered brass shot glasses crowned with crisp Kolkata puchkas and spice powders',
        servingStyle: 'Hammered Brass Shots & Chaat',
        focalPosition: 'object-left',
      },
    ],
  },
  {
    id: 'bengali-traditional',
    indexLabel: '02',
    name: 'Bengali Traditional Food',
    bengaliSub: 'Bangaliana Rannaghor',
    clusterLabel: 'Heritage Kitchens',
    tastingLabel: 'Tasting Plates',
    shortCaption: 'Piping hot luchi, kosha mangsho, Kolkata fish fry & chingri malai.',
    highlights: ['Luchi & Kosha', 'Bhetki Fish Fry', 'Chingri Malai', 'Kasundi Begun'],
    image: IMAGES.bengaliThali,
    imageAlt: 'Antique Bengali kansa brass thali lined with banana leaf holding golden puffed luchis, kosha mangsho, bhetki fish fry, and chingri malai',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.bengaliThali,
        imageAlt: 'Royal Bengali kansa brass thali lined with banana leaf holding golden puffed luchis and glossy slow-cooked kosha mangsho',
        servingStyle: 'Kansa Thali Luchi & Kosha',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.mishtiCalcuttaArt,
        imageAlt: 'Colourful Mishti Calcutta culinary artwork celebrating Kolkata street and Bengali feast icons',
        servingStyle: 'Bangaliana Heritage Feast',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.bengaliThali,
        imageAlt: 'Succulent Bengali chingri malai prawns in a painted clay pot beside diamond-cut bhetki fish fry',
        servingStyle: 'Clay Pot Chingri & Bhetki Fry',
        focalPosition: 'object-right',
      },
    ],
  },
  {
    id: 'north-indian',
    indexLabel: '03',
    name: 'North Indian & Live Grill',
    bengaliSub: 'Sigri Tikka & Sliders',
    clusterLabel: 'Live Grill Zone',
    tastingLabel: 'Small Skewers',
    shortCaption: 'Sizzling charcoal tikka skewers, butter pav bhaji sliders & regional flatbreads.',
    highlights: ['Charcoal Tikka', 'Mini Pav Bhaji', 'Amritsari Kulcha', 'Jhalmuri Cones'],
    image: IMAGES.indiaPunjabi,
    imageAlt: 'Butter-brushed miniature Amritsari kulchas with tandoori skewers and copper bowl of dal',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.indiaPunjabi,
        imageAlt: 'Miniature Amritsari kulchas and smoky tandoori skewers served with creamy dal',
        servingStyle: 'Kulcha & Tandoori Trio',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.miniSliderBite,
        imageAlt: 'Fingertip-sized miniature street slider layered with patty, relish, and toasted bun',
        servingStyle: 'Fingertip Gourmet Sliders',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.miniTrayMeal,
        imageAlt: 'Tiny wooden tray carrying a double mini slider and miniature fries',
        servingStyle: 'Mini Slider & Fry Tray',
        focalPosition: 'object-center',
      },
    ],
  },
  {
    id: 'mughlai-delights',
    indexLabel: '04',
    name: 'Mughlai & Kebabs',
    bengaliSub: 'Handi Biryani & Kebab Court',
    clusterLabel: 'Royal Classics',
    tastingLabel: 'Mini Handis',
    shortCaption: 'Steaming copper-handi Kolkata biryani, seekh & galouti kebabs.',
    highlights: ['Mini Handi Biryani', 'Galouti Kebab', 'Seekh Skewers', 'Butter Kulcha'],
    image: IMAGES.mughlaiGrill,
    imageAlt: 'Royal saffron Kolkata dum biryani with golden potato in a hammered copper handi beside melt-in-mouth galouti kebab on warqi paratha',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.mughlaiGrill,
        imageAlt: 'Royal saffron Kolkata dum biryani with golden potato in a hammered copper handi',
        servingStyle: 'Shahi Saffron Handi Biryani',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Individual copper handi of Kolkata saffron biryani garnished with fried onions and mint',
        servingStyle: 'Copper Handi Dum Portion',
        focalPosition: 'object-center',
      },
    ],
  },
  {
    id: 'south-indian',
    indexLabel: '05',
    name: 'South Indian Specials',
    bengaliSub: 'Banana Leaf Tiffin',
    clusterLabel: 'Coastal & Tiffin',
    tastingLabel: 'Mini Tiffin',
    shortCaption: 'Paper-thin mini masala dosas, button idlis, medu vada & filter coffee.',
    highlights: ['Mini Masala Dosa', 'Button Idli', 'Medu Vada', 'Filter Coffee'],
    image: IMAGES.indiaSouth,
    imageAlt: 'Fresh green banana leaf holding crisp mini masala dosa cone, ghee podi idli, and chutneys',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.indiaSouth,
        imageAlt: 'Banana-leaf miniature tiffin bites plated with aromatic chutneys and spice blends',
        servingStyle: 'Banana-Leaf Tiffin Platter',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.mishtiChai,
        imageAlt: 'Hot frothy brew poured in gleaming brass and earthen cups beside golden crisp snacks',
        servingStyle: 'Brass Tiffin & Hot Brew',
        focalPosition: 'object-right',
      },
    ],
  },
  {
    id: 'indo-chinese',
    indexLabel: '06',
    name: 'Indo-Chinese & Momos',
    bengaliSub: 'Tangra Wok & Steamer Alley',
    clusterLabel: 'Wok & Steam',
    tastingLabel: 'Hot Bowls',
    shortCaption: 'Wok-hot Tangra chilli bites, crispy spring rolls & steaming bamboo momos.',
    highlights: ['Tangra Chilli Bites', 'Steamed Momos', 'Spring Rolls', 'Hakka Nests'],
    image: IMAGES.indiaNepali,
    imageAlt: 'Steaming bamboo basket of hand-pleated Nepali momos with fiery sesame jhol',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.indiaNepali,
        imageAlt: 'Hand-pleated momos steaming inside a traditional bamboo basket',
        servingStyle: 'Bamboo Steamer Jhol Momos',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.miniFoodCartGlow,
        imageAlt: 'Illuminated miniature street food cart displaying crispy skewers and steaming bowls',
        servingStyle: 'Mela Street Skewers & Cart',
        focalPosition: 'object-center',
      },
    ],
  },
  {
    id: 'sweets-desserts',
    indexLabel: '07',
    name: 'Desserts & Bengali Mishti',
    bengaliSub: 'Live Hot Jalebi & Mishti Mukh',
    clusterLabel: 'Sweet Pavilion',
    tastingLabel: 'Mini Sweets',
    shortCaption: 'Piping hot syrup jalebis, warm gulab jamun, sandesh & terracotta mishti doi.',
    highlights: ['Live Hot Jalebi', 'Nolen Gur Sandesh', 'Mishti Doi', 'Mini Pastries'],
    image: IMAGES.indiaMishti,
    imageAlt: 'Brass platter of Bengali rasgullas, golden mini jalebis, nolen gur sandesh, and gulab jamuns',
    focalPosition: 'object-center',
    slides: [
      {
        image: IMAGES.indiaMishti,
        imageAlt: 'Glistening golden mini jalebis beside nolen gur sandesh and rasgullas',
        servingStyle: 'Brass Jalebi & Nolen Gur Sandesh',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.indiaDoi,
        imageAlt: 'Terracotta clay pots of creamy caramelised saffron mishti doi',
        servingStyle: 'Terracotta Saffron Mishti Doi',
        focalPosition: 'object-center',
      },
      {
        image: IMAGES.miniPastriesPastel,
        imageAlt: 'Bright pastel array of miniature berry pastries and sweet dessert bites',
        servingStyle: 'Pastel Mini Dessert Bites',
        focalPosition: 'object-center',
      },
    ],
  },
  {
    id: 'beverages-refreshments',
    indexLabel: '08',
    name: 'Beverages & Matir Bhar Chai',
    bengaliSub: 'Live Steaming Kulhad Chai',
    clusterLabel: 'Beverage Adda',
    tastingLabel: 'Clay Cups',
    shortCaption: 'High-pour steaming masala chai in clay kulhads & refreshing seasonal coolers.',
    highlights: ['Matir Bhar Chai', 'Kesar Pista Lassi', 'Gondhoraj Cooler', 'Spiced Shikanji'],
    image: IMAGES.mishtiChai,
    imageAlt: 'Brass kettle pouring frothy masala chai into painted earthen matir bhar kulhad cups',
    focalPosition: 'object-right',
    slides: [
      {
        image: IMAGES.mishtiChai,
        imageAlt: 'Brass kettle pouring steaming frothy masala chai into painted terracotta matir bhar cups',
        servingStyle: 'High-Pour Matir Bhar Chai',
        focalPosition: 'object-right',
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Saffron and cardamom clay kulhad chai cups garnished with rose petals',
        servingStyle: 'Rose & Cardamom Kulhad Chai',
        focalPosition: 'object-right',
      },
    ],
  },
];

export const CARNIVAL_PILLARS = [
  {
    number: '01',
    title: 'Explore Miniature Portions',
    detail: 'Enjoy thoughtfully sized tasting bites across regional Indian cuisines without getting full too fast.',
  },
  {
    number: '02',
    title: 'Lively Food & Music Atmosphere',
    detail: 'Live kitchen counters, acoustic warmth, open-air stage performances, and Kolkata mela hospitality.',
  },
  {
    number: '03',
    title: 'Learn Through Cooking Sessions',
    detail: 'Hands-on culinary workshops and interactive demonstrations celebrating spice, technique, and plating craft.',
  },
];

export const MARQUEE_STRIP = [
  { title: 'Puchka & Chaat', sub: 'Tangy Street Bites' },
  { title: 'Bengali Thali Bites', sub: 'Luchi · Kosha' },
  { title: 'Sizzling Grill & Tikka', sub: 'Live Counters' },
  { title: 'Mini Handi Biryani', sub: 'Royal Saffron' },
  { title: 'Live Hot Jalebi', sub: 'Warm & Crisp' },
  { title: 'South Indian Tiffin', sub: 'Mini Dosa · Idli' },
  { title: 'Matir Bhar Chai', sub: 'Terracotta Pour' },
  { title: 'Cooking Workshops', sub: 'Learn · Cook · Celebrate' },
];

export const CONCERT_NIGHTS = [
  { night: 0, label: 'All Programme Slots', shortLabel: 'All Slots' },
  { night: 1, label: 'Opening Programme', shortLabel: 'Opening' },
  { night: 2, label: 'Folk & Adda Evening', shortLabel: 'Folk & Adda' },
  { night: 3, label: 'Melody & Live Band', shortLabel: 'Melody' },
  { night: 4, label: 'Indie & Fusion', shortLabel: 'Fusion' },
  { night: 5, label: 'Grand Finale', shortLabel: 'Finale' },
];

export const CONCERT_ENQUIRY_TOPICS = [
  {
    id: 'Artist & Singer Management',
    shortLabel: 'Artist Management',
    caption: 'Performer bookings, backstage riders & set-list scheduling',
  },
  {
    id: 'Stage & Concert Sponsorship',
    shortLabel: 'Stage Sponsorship',
    caption: 'Title stage partner, LED branding & spotlight activations',
  },
  {
    id: 'VIP & Group Concert Passes',
    shortLabel: 'VIP & Group Passes',
    caption: 'Corporate seating, family boxes & group music passes',
  },
  {
    id: 'Sound, Stage & Media',
    shortLabel: 'Production & Media',
    caption: 'Live audio, lighting production & concert press coverage',
  },
] as const;

export const TICKET_HIGHLIGHTS = [
  { title: 'Accessible Entry Passes', detail: 'Category details & pricing to be announced.' },
  { title: 'Family & Group Friendly', detail: 'Designed for kids, youth, families & seniors.' },
  { title: 'Official Online Partner', detail: 'Secure checkout link published when live.' },
  { title: 'Digital QR-Code Entry', detail: 'Fast contactless check-in at City Square Ground.' },
];

export const CONTACT_TOPICS = [
  'Food Stall Registration',
  'Cooking Class Enquiry',
  'Sponsorship Opportunities',
  'General Visitor Support',
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Stay Updated on Dates',
    detail: 'Follow our official announcements for confirmed festival dates, pass categories, and workshop timings.',
  },
  {
    step: '02',
    title: 'Book via Official Partner',
    detail: 'Once booking opens, reserve your entry securely through our official ticketing partner portal.',
  },
  {
    step: '03',
    title: 'Arrive & Explore the Ground',
    detail: 'Scan your digital pass at City Square Ground and explore miniature food lanes, live music, and classes.',
  },
] as const;

export const NAV_PRIMARY_LINKS = [
  { label: 'About', href: '#events' },
  { label: 'Food', href: '#food-gallery' },
  { label: 'Concert', href: '#concert' },
  { label: 'Classes', href: '#cooking-classes' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'Venue', href: '#how-to-reach' },
];

export const ALL_SECTION_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Festival Journal', href: '#events' },
  { label: 'Flavours of India', href: '#flavours-of-india' },
  { label: 'Food Discovery', href: '#food-gallery' },
  { label: 'Cooking Classes', href: '#cooking-classes' },
  { label: 'Carnival Experience', href: '#carnival' },
  { label: 'Concert Stage', href: '#concert' },
  { label: 'Tickets & Enquiries', href: '#tickets' },
  { label: 'Sponsors & Partners', href: '#sponsors' },
  { label: 'Ground Plan', href: '#ground-plan' },
  { label: 'How to Reach Us', href: '#how-to-reach' },
  { label: 'Contact Us', href: '#contact' },
];

export const EVENT_DESTINATION = {
  eventName: 'Mukhe Rochok – Miniature Food Festival',
  venueTitle: 'City Square Ground / Clock Tower Ground',
  shortVenue: 'City Square Ground, New Town, Kolkata',
  address: 'HFM5+2C6, BG Block, Action Area I, New Town, Kolkata, West Bengal 700163, India',
  plusCode: 'HFM5+2C6',
  // Verified from Open Location Code 7MJCHFM5+2C6 (BG Block, Action Area I, New Town)
  lat: 22.582538,
  lng: 88.458516,
} as const;

export type LandmarkCategory =
  | 'event'
  | 'monument'
  | 'mall'
  | 'hotel'
  | 'park'
  | 'convention';

export interface NewTownLandmark {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  roleLabel: string;
  category: LandmarkCategory;
  addressNote: string;
  lat: number;
  lng: number;
  isMainEvent?: boolean;
}

// Coordinates verified against OpenStreetMap Overpass elements & Open Location Codes in New Town, Kolkata
export const NEW_TOWN_LANDMARKS: NewTownLandmark[] = [
  {
    id: 'city-square-ground',
    order: 1,
    name: 'City Square Ground',
    shortLabel: 'City Square Ground',
    roleLabel: 'MAIN EVENT LOCATION',
    category: 'event',
    addressNote: 'HFM5+2C6, BG Block, Action Area I, New Town, Kolkata 700163',
    lat: 22.582538,
    lng: 88.458516,
    isMainEvent: true,
  },
  {
    id: 'new-town-clock-tower',
    order: 2,
    name: 'New Town Clock Tower',
    shortLabel: 'Clock Tower',
    roleLabel: 'Historic Square Landmark',
    category: 'monument',
    addressNote: 'Action Area I Plaza (HFJ5+JHM), New Town, Kolkata',
    lat: 22.581588,
    lng: 88.458922,
  },
  {
    id: 'central-shopping-mall',
    order: 3,
    name: 'Central Shopping Mall',
    shortLabel: 'Central Mall',
    roleLabel: 'Shopping Landmark',
    category: 'mall',
    addressNote: 'Action Area I (adjacent to BG Block), New Town, Kolkata',
    lat: 22.583026,
    lng: 88.458709,
  },
  {
    id: 'axis-mall',
    order: 4,
    name: 'Axis Mall',
    shortLabel: 'Axis Mall',
    roleLabel: 'Shopping & Dining Hub',
    category: 'mall',
    addressNote: 'Biswa Bangla Sarani, Action Area I, New Town, Kolkata',
    lat: 22.57956,
    lng: 88.459921,
  },
  {
    id: 'novotel-kolkata',
    order: 5,
    name: 'Novotel Kolkata Hotel & Residences',
    shortLabel: 'Novotel Kolkata',
    roleLabel: 'Hospitality Landmark',
    category: 'hotel',
    addressNote: 'Biswa Bangla Sarani, Action Area I, New Town, Kolkata',
    lat: 22.579708,
    lng: 88.461675,
  },
  {
    id: 'biswa-bangla-gate',
    order: 6,
    name: 'Biswa Bangla Gate / New Town Gate',
    shortLabel: 'Biswa Bangla Gate',
    roleLabel: 'Iconic Archway Landmark',
    category: 'monument',
    addressNote: 'Narkel Bagan Crossing, Biswa Bangla Sarani, New Town',
    lat: 22.578635,
    lng: 88.471811,
  },
  {
    id: 'biswa-bangla-convention-centre',
    order: 7,
    name: 'Biswa Bangla Convention Centre',
    shortLabel: 'Convention Centre',
    roleLabel: 'Convention & Exhibition Hub',
    category: 'convention',
    addressNote: 'Biswa Bangla Sarani, Action Area I, New Town, Kolkata',
    lat: 22.582197,
    lng: 88.474547,
  },
  {
    id: 'eco-park',
    order: 8,
    name: 'Eco Park',
    shortLabel: 'Eco Park',
    roleLabel: 'Major Urban Park (North)',
    category: 'park',
    addressNote: 'Biswa Bangla Sarani, Action Area II, New Town, Kolkata',
    lat: 22.602214,
    lng: 88.466388,
  },
];

export interface ApproachRoadCorridor {
  id: 'south' | 'north' | 'east' | 'west';
  zoneLabel: string;
  corridorName: string;
  originLabel: string;
  color: string;
  coordinates: [number, number][];
}

// Verified OpenStreetMap road-network driving geometry via OSRM converging on City Square Ground (22.582538, 88.458516)
export const KOLKATA_APPROACH_ROADS: ApproachRoadCorridor[] = [
  {
    id: 'south',
    zoneLabel: 'South Kolkata',
    corridorName: 'EM Bypass · Maa / Chingrighata · Biswa Bangla Sarani',
    originLabel: 'Jadavpur (South Kolkata)',
    color: '#D93829',
    coordinates: [
      [22.49567, 88.3706],
      [22.49183, 88.37231],
      [22.4914, 88.37321],
      [22.49201, 88.37464],
      [22.49345, 88.37527],
      [22.49432, 88.37668],
      [22.49321, 88.37867],
      [22.49279, 88.38181],
      [22.4918, 88.38301],
      [22.49171, 88.38555],
      [22.49305, 88.38888],
      [22.49758, 88.39569],
      [22.50085, 88.39706],
      [22.50336, 88.40054],
      [22.51065, 88.40178],
      [22.5139, 88.40164],
      [22.52779, 88.39493],
      [22.54706, 88.3993],
      [22.54846, 88.40012],
      [22.55114, 88.40342],
      [22.55233, 88.40565],
      [22.55297, 88.40891],
      [22.55501, 88.41148],
      [22.5579, 88.4119],
      [22.5598, 88.41396],
      [22.57731, 88.42328],
      [22.58312, 88.43295],
      [22.58038, 88.43813],
      [22.58021, 88.44117],
      [22.58183, 88.45261],
      [22.58135, 88.45746],
      [22.58285, 88.45778],
      [22.582538, 88.458516],
    ],
  },
  {
    id: 'north',
    zoneLabel: 'North Kolkata',
    corridorName: 'Nagerbazar · VIP Road · Biswa Bangla Sarani',
    originLabel: 'Dum Dum / Nagerbazar (North Kolkata)',
    color: '#B45309',
    coordinates: [
      [22.62211, 88.40826],
      [22.62282, 88.41424],
      [22.62018, 88.41347],
      [22.61978, 88.41709],
      [22.61867, 88.41826],
      [22.61878, 88.42103],
      [22.61753, 88.42073],
      [22.61672, 88.41992],
      [22.61477, 88.42028],
      [22.61082, 88.42686],
      [22.60804, 88.42526],
      [22.60723, 88.42659],
      [22.60469, 88.42557],
      [22.60396, 88.43219],
      [22.60495, 88.43455],
      [22.60405, 88.43625],
      [22.59544, 88.44711],
      [22.58786, 88.45875],
      [22.58676, 88.45867],
      [22.58695, 88.45672],
      [22.58396, 88.45643],
      [22.58372, 88.45794],
      [22.58285, 88.45778],
      [22.582538, 88.458516],
    ],
  },
  {
    id: 'east',
    zoneLabel: 'East Kolkata',
    corridorName: 'Action Area III · Biswa Bangla Gate · Action Area I',
    originLabel: 'Action Area III (East New Town)',
    color: '#0F766E',
    coordinates: [
      [22.5666, 88.51467],
      [22.5615, 88.51237],
      [22.55913, 88.51309],
      [22.5533, 88.51116],
      [22.55357, 88.51012],
      [22.55821, 88.49559],
      [22.56314, 88.48634],
      [22.56447, 88.4847],
      [22.56774, 88.48175],
      [22.57205, 88.4801],
      [22.57535, 88.47979],
      [22.57636, 88.47919],
      [22.57713, 88.4782],
      [22.58017, 88.46278],
      [22.58111, 88.46297],
      [22.58066, 88.46152],
      [22.58107, 88.45905],
      [22.58256, 88.45936],
      [22.582538, 88.458516],
    ],
  },
  {
    id: 'west',
    zoneLabel: 'West Kolkata',
    corridorName: 'Howrah Bridge · Central Ave · Salt Lake · New Town',
    originLabel: 'Howrah Station (West Kolkata)',
    color: '#1D4ED8',
    coordinates: [
      [22.58281, 88.3424],
      [22.58246, 88.34327],
      [22.586, 88.34448],
      [22.58667, 88.34206],
      [22.58443, 88.34952],
      [22.58339, 88.3501],
      [22.58722, 88.35173],
      [22.58536, 88.37469],
      [22.58043, 88.38763],
      [22.57984, 88.39506],
      [22.57972, 88.39799],
      [22.58074, 88.40097],
      [22.58085, 88.4051],
      [22.58498, 88.41187],
      [22.58347, 88.41846],
      [22.58555, 88.42214],
      [22.57926, 88.42645],
      [22.58314, 88.43308],
      [22.58038, 88.43813],
      [22.58021, 88.44117],
      [22.58183, 88.45261],
      [22.58135, 88.45746],
      [22.58285, 88.45778],
      [22.582538, 88.458516],
    ],
  },
];

export type GoogleTravelMode = 'driving' | 'transit' | 'two-wheeler';

export const MUKHE_ROCHOK_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=HFM5%2B2C6%2C%20BG%20Block%2C%20Action%20Area%20I%2C%20New%20Town%2C%20Kolkata%2C%20West%20Bengal%20700163&travelmode=driving';

const STORAGE_KEY = 'gimff_kolkata_config_v12';

export function buildGoogleMapsDirectionsUrl({
  origin,
  destination = EVENT_DESTINATION.address,
  travelMode = 'driving',
}: {
  origin?: string;
  destination?: string;
  travelMode?: GoogleTravelMode;
} = {}): string {
  const dest =
    destination.trim() ||
    `${EVENT_DESTINATION.venueTitle}, ${EVENT_DESTINATION.address}`;
  const modeParam = travelMode === 'two-wheeler' ? 'driving' : travelMode;
  const params = new URLSearchParams({
    api: '1',
    destination: dest,
    travelmode: modeParam,
  });
  if (origin && origin.trim()) {
    params.set('origin', origin.trim());
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function buildMapsUrl(destination: string): string {
  const dest =
    destination.trim() ||
    `${EVENT_DESTINATION.venueTitle}, ${EVENT_DESTINATION.address}`;
  return buildGoogleMapsDirectionsUrl({ destination: dest, travelMode: 'driving' });
}

export function buildWhatsAppUrl(phoneNumber: string, text: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '') || '919830000000';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function loadConfig(): FestivalConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      singers:
        Array.isArray(parsed.singers) && parsed.singers.length === 6
          ? parsed.singers.map((s: SingerProfile, idx: number) => ({
              ...DEFAULT_SINGERS[idx],
              ...s,
            }))
          : DEFAULT_SINGERS,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: FestivalConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage errors
  }
}

export function resetConfig(): FestivalConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_CONFIG;
}
