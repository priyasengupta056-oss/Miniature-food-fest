export interface FoodSlide {
  image: string;
  imageAlt: string;
  servingStyle: string;
  focalPosition?: string;
  isHot?: boolean;
}

export interface FoodCategory {
  id: string;
  indexLabel: string;
  name: string;
  bengaliSub: string;
  stallsCount: number;
  priceTag: string;
  shortCaption: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  focalPosition?: string;
  isHot: boolean;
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
  durationDays: number;
  stallsTotal: number;
  singersTotal: number;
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
  // Generated bespoke culinary scenes
  heroFeast: '/src/assets/images/hero_miniature_feast_1797932418992.jpg',
  heroPuchka: '/src/assets/images/hero_floating_puchka_1797932419095.jpg',
  bengaliThali: '/src/assets/images/food_bengali_thali_1797932417729.jpg',
  mughlaiGrill: '/src/assets/images/food_mughlai_grill_1797932421000.jpg',
  mishtiChai: '/src/assets/images/food_mishti_chai_1797932421147.jpg',
  concertStage: '/src/assets/images/concert_festival_stage_1797932421229.jpg',
  // User-shared joyful miniature food photos (cleanly cropped)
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
  // All-India mouth-watering regional dishes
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
    id: 'dish-muslim',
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
  hideCaption?: boolean;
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
];

export const DEFAULT_SINGERS: SingerProfile[] = [
  {
    id: 1,
    slotLabel: 'Singer 01',
    name: 'Arijit Singh',
    genre: 'Bollywood & Soulful Playback',
    dayLabel: 'Night 5 · Grand Finale',
    nightNumber: 5,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
  {
    id: 2,
    slotLabel: 'Singer 02',
    name: 'Shreya Ghoshal',
    genre: 'Playback & Classical Melody',
    dayLabel: 'Night 3 · Headline',
    nightNumber: 3,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
  {
    id: 3,
    slotLabel: 'Singer 03',
    name: 'Shaan',
    genre: 'Bollywood & Pop Live',
    dayLabel: 'Night 2 · Headline',
    nightNumber: 2,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
  {
    id: 4,
    slotLabel: 'Singer 04',
    name: 'Neha Kakkar',
    genre: 'Bollywood Chartbusters & Live',
    dayLabel: 'Night 1 · Headline',
    nightNumber: 1,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
  {
    id: 5,
    slotLabel: 'Singer 05',
    name: 'Jubin Nautiyal',
    genre: 'Romantic & Sufi Playback',
    dayLabel: 'Night 4 · Headline',
    nightNumber: 4,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
  {
    id: 6,
    slotLabel: 'Singer 06',
    name: 'Anjan Dutta',
    genre: 'Bengali Urban Folk & Rock',
    dayLabel: 'Night 2 · Evening',
    nightNumber: 2,
    statusNote: 'Live in Concert · Kolkata Mar 2027',
  },
];

export const DEFAULT_CONFIG: FestivalConfig = {
  name: 'Mukh এ Rochok',
  tagline: 'Chhoto Chhoto Khabar, Boro Boro Anondo!',
  taglineEnglish: 'Little bites, big happiness!',
  city: 'Kolkata, West Bengal, India',
  monthYear: 'March 2027',
  durationDays: 5,
  stallsTotal: 60,
  singersTotal: 6,
  datesStatus: 'Exact March Dates Coming Soon',
  timingsStatus: '5 Festive Nights · Miniature Food & Spring Colours',
  venueName: 'City Square Ground / Clock Tower Ground (Action Area I, New Town)',
  mapsDestination:
    'City Square Ground, HFM5+2C6, BG Block, Action Area I, New Town, Kolkata, West Bengal 700163, India',
  ticketsLive: false,
  ticketPartnerName: 'Official Ticket Booking Partner (Coming Soon)',
  ticketPartnerUrl: '',
  ticketPriceNote: 'Pocket-friendly family entry tickets · Prices coming soon',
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
    stallsCount: 10,
    priceTag: 'From ₹30',
    shortCaption: 'Crisp puchkas, papdi chaat, mini kathi rolls & golden shingaras.',
    highlights: ['Puchka Shots', 'Papdi Chaat', 'Mini Kathi Rolls', 'Flaky Samosas'],
    image: IMAGES.miniChaatFlatlay,
    imageAlt: 'Colourful miniature street chaat baskets surrounded by vibrant spice and chutney bowls on bright blue wood',
    focalPosition: 'object-center',
    isHot: false,
    slides: [
      {
        image: IMAGES.miniChaatFlatlay,
        imageAlt: 'Overhead turquoise table spread with woven baskets of crispy chaat and colourful chutney bowls',
        servingStyle: 'Rainbow Chaat & Spice Bowls',
        focalPosition: 'object-center',
        isHot: false,
      },
      {
        image: IMAGES.heroPuchka,
        imageAlt: 'Crisp royal Kolkata puchkas balanced with ruby pomegranate and emerald mint chutney on brushed brass',
        servingStyle: 'Brass Shot Royal Puchka',
        focalPosition: 'object-center',
        isHot: false,
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Hammered brass shot glasses crowned with crisp Kolkata puchkas and spice powders',
        servingStyle: 'Hammered Brass Shots & Chaat',
        focalPosition: 'object-left',
        isHot: false,
      },
    ],
  },
  {
    id: 'bengali-traditional',
    indexLabel: '02',
    name: 'Bengali Traditional Food',
    bengaliSub: 'Bangaliana Rannaghor',
    stallsCount: 10,
    priceTag: 'From ₹50',
    shortCaption: 'Piping hot luchi, kosha mangsho, Kolkata fish fry & chingri malai.',
    highlights: ['Luchi & Kosha', 'Bhetki Fish Fry', 'Chingri Malai', 'Kasundi Begun'],
    image: IMAGES.bengaliThali,
    imageAlt: 'Antique Bengali kansa brass thali lined with banana leaf holding golden puffed luchis, kosha mangsho, bhetki fish fry, and chingri malai',
    focalPosition: 'object-center',
    isHot: true,
    slides: [
      {
        image: IMAGES.bengaliThali,
        imageAlt: 'Royal Bengali kansa brass thali lined with banana leaf holding golden puffed luchis and glossy slow-cooked kosha mangsho',
        servingStyle: 'Kansa Thali Luchi & Kosha',
        focalPosition: 'object-center',
        isHot: true,
      },
      {
        image: IMAGES.mishtiCalcuttaArt,
        imageAlt: 'Colourful Mishti Calcutta culinary artwork celebrating Kolkata street and Bengali feast icons',
        servingStyle: 'Bangaliana Heritage Feast',
        focalPosition: 'object-center',
        isHot: false,
      },
      {
        image: IMAGES.bengaliThali,
        imageAlt: 'Succulent Bengali chingri malai prawns in a painted clay pot beside diamond-cut bhetki fish fry',
        servingStyle: 'Clay Pot Chingri & Bhetki Fry',
        focalPosition: 'object-right',
        isHot: true,
      },
    ],
  },
  {
    id: 'north-indian',
    indexLabel: '03',
    name: 'North Indian & Live Grill',
    bengaliSub: 'Sigri Tikka & Sliders',
    stallsCount: 8,
    priceTag: 'From ₹50',
    shortCaption: 'Sizzling charcoal tikka skewers, butter pav bhaji sliders & egg devil.',
    highlights: ['Charcoal Tikka', 'Mini Pav Bhaji', 'Egg Devil Chop', 'Jhalmuri Cones'],
    image: IMAGES.miniSliderBite,
    imageAlt: 'Bright miniature slider burger held between fingertips with blurred wooden platter of mini sliders behind',
    focalPosition: 'object-center',
    isHot: true,
    slides: [
      {
        image: IMAGES.miniSliderBite,
        imageAlt: 'Fingertip-sized miniature street slider layered with patty, relish, and toasted bun',
        servingStyle: 'Fingertip Gourmet Sliders',
        focalPosition: 'object-center',
        isHot: true,
      },
      {
        image: IMAGES.miniTrayMeal,
        imageAlt: 'Tiny wooden tray carrying a double mini slider and miniature fries',
        servingStyle: 'Mini Slider & Fry Tray',
        focalPosition: 'object-center',
        isHot: true,
      },
      {
        image: IMAGES.mughlaiGrill,
        imageAlt: 'Smoking charcoal-grilled tikka skewers over glowing embers on clay sigri',
        servingStyle: 'Butter-Glazed Sigri Tikkas',
        focalPosition: 'object-left',
        isHot: true,
      },
    ],
  },
  {
    id: 'mughlai-delights',
    indexLabel: '04',
    name: 'Mughlai & Kebabs',
    bengaliSub: 'Handi Biryani & Kebab Court',
    stallsCount: 7,
    priceTag: 'From ₹60',
    shortCaption: 'Steaming copper-handi Kolkata biryani, seekh & galouti kebabs.',
    highlights: ['Mini Handi Biryani', 'Galouti Kebab', 'Seekh Skewers', 'Butter Kulcha'],
    image: IMAGES.mughlaiGrill,
    imageAlt: 'Royal saffron Kolkata dum biryani with golden potato in a hammered copper handi beside melt-in-mouth galouti kebab on warqi paratha',
    focalPosition: 'object-center',
    isHot: true,
    slides: [
      {
        image: IMAGES.mughlaiGrill,
        imageAlt: 'Royal saffron Kolkata dum biryani with golden potato in a hammered copper handi',
        servingStyle: 'Shahi Saffron Handi Biryani',
        focalPosition: 'object-center',
        isHot: true,
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Individual copper handi of Kolkata saffron biryani garnished with fried onions, mint, and silver leaf',
        servingStyle: 'Silver-Leaf Copper Handi',
        focalPosition: 'object-center',
        isHot: true,
      },
    ],
  },
  {
    id: 'south-indian',
    indexLabel: '05',
    name: 'South Indian Specials',
    bengaliSub: 'Banana Leaf Tiffin',
    stallsCount: 7,
    priceTag: 'From ₹40',
    shortCaption: 'Paper-thin mini masala dosas, button idlis, medu vada & filter coffee.',
    highlights: ['Mini Masala Dosa', 'Button Idli', 'Medu Vada', 'Filter Coffee'],
    image: IMAGES.miniBurgersHand,
    imageAlt: 'Bright overhead view of palm-sized miniature bites arranged playfully for easy sampling',
    focalPosition: 'object-center',
    isHot: true,
    slides: [
      {
        image: IMAGES.bengaliThali,
        imageAlt: 'Banana-leaf miniature tiffin bites plated with aromatic chutneys and spice blends',
        servingStyle: 'Banana-Leaf Tiffin Platter',
        focalPosition: 'object-left',
        isHot: true,
      },
      {
        image: IMAGES.mishtiChai,
        imageAlt: 'Hot frothy brew poured in gleaming brass and earthen cups beside golden crisp snacks',
        servingStyle: 'Brass Tiffin & Hot Brew',
        focalPosition: 'object-right',
        isHot: true,
      },
    ],
  },
  {
    id: 'indo-chinese',
    indexLabel: '06',
    name: 'Indo-Chinese Corner',
    bengaliSub: 'Tangra Wok Alley',
    stallsCount: 6,
    priceTag: 'From ₹45',
    shortCaption: 'Wok-hot Tangra chilli bites, crispy spring rolls & steaming momos.',
    highlights: ['Tangra Chilli Bites', 'Steamed Momos', 'Spring Rolls', 'Hakka Nests'],
    image: IMAGES.miniFoodCartGlow,
    imageAlt: 'Charming miniature street food cart glowing with warm lights and skewered street bites',
    focalPosition: 'object-center',
    isHot: true,
    slides: [
      {
        image: IMAGES.miniFoodCartGlow,
        imageAlt: 'Illuminated miniature street food cart displaying crispy skewers and steaming bowls',
        servingStyle: 'Mela Street Skewers & Cart',
        focalPosition: 'object-center',
        isHot: true,
      },
      {
        image: IMAGES.concertStage,
        imageAlt: 'Live Kolkata street food stalls glowing under amber lanterns with rising wok steam',
        servingStyle: 'Tangra Night Wok Stalls',
        focalPosition: 'object-left',
        isHot: true,
      },
    ],
  },
  {
    id: 'sweets-desserts',
    indexLabel: '07',
    name: 'Desserts & Bengali Mishti',
    bengaliSub: 'Live Hot Jalebi & Mishti Mukh',
    stallsCount: 6,
    priceTag: 'From ₹30',
    shortCaption: 'Piping hot syrup jalebis, warm gulab jamun, sandesh & saffron rabri.',
    highlights: ['Live Hot Jalebi', 'Nolen Gur Sandesh', 'Warm Gulab Jamun', 'Saffron Rabri'],
    image: IMAGES.miniPastriesPastel,
    imageAlt: 'Pastel studio display of colourful jewel-sized berry cakes, cheesecakes, and sweet tarts',
    focalPosition: 'object-center',
    isHot: false,
    slides: [
      {
        image: IMAGES.miniPastriesPastel,
        imageAlt: 'Bright pastel array of miniature berry pastries and sweet dessert bites',
        servingStyle: 'Pastel Mini Dessert Bites',
        focalPosition: 'object-center',
        isHot: false,
      },
      {
        image: IMAGES.mishtiChai,
        imageAlt: 'Glistening golden mini jalebis on brass beside molded nolen gur sandesh with pistachios',
        servingStyle: 'Brass Jalebi & Nolen Gur Sandesh',
        focalPosition: 'object-left',
        isHot: true,
      },
    ],
  },
  {
    id: 'beverages-refreshments',
    indexLabel: '08',
    name: 'Beverages & Matir Bhar Chai',
    bengaliSub: 'Live Steaming Kulhad Chai',
    stallsCount: 6,
    priceTag: 'From ₹25',
    shortCaption: 'High-pour steaming masala chai in clay kulhads & festive coolers.',
    highlights: ['Matir Bhar Chai', 'Kesar Pista Lassi', 'Gondhoraj Cooler', 'Mishti Doi'],
    image: IMAGES.mishtiChai,
    imageAlt: 'Brass kettle pouring frothy masala chai into painted earthen matir bhar kulhad cups beside chilled gondhoraj lime cooler',
    focalPosition: 'object-right',
    isHot: true,
    slides: [
      {
        image: IMAGES.mishtiChai,
        imageAlt: 'Brass kettle pouring steaming frothy masala chai into painted terracotta matir bhar cups',
        servingStyle: 'High-Pour Matir Bhar Chai',
        focalPosition: 'object-right',
        isHot: true,
      },
      {
        image: IMAGES.heroFeast,
        imageAlt: 'Saffron and cardamom clay kulhad chai cups garnished with rose petals',
        servingStyle: 'Rose & Cardamom Kulhad Chai',
        focalPosition: 'object-right',
        isHot: true,
      },
    ],
  },
];

export const CARNIVAL_PILLARS = [
  {
    number: '01',
    title: 'Explore Miniature Portions',
    detail: 'Enjoy affordable tasting sizes across 60 diverse food stalls without getting full too fast.',
  },
  {
    number: '02',
    title: 'Lively Food Carnival Atmosphere',
    detail: 'Five festive nights of live kitchen counters, music performances, and glowing Kolkata mela charm.',
  },
  {
    number: '03',
    title: 'Vibrant Spring Colour Vibes',
    detail: 'Celebrate March 2027 with joyful bursts of colour, chilled thandai pours, brass dhak & celebration.',
  },
];

export const CARNIVAL_HIGHLIGHTS = [
  {
    id: 'ev-night-market',
    kicker: '60 Kitchens · Late Night',
    title: '60 Glowing Food Stalls',
    subtitle: 'Red & yellow lantern avenues open till late night',
    image: IMAGES.miniFoodCartGlow,
    imageAlt: 'Illuminated miniature street food cart with warm glowing lights, striped awning, and colourful snacks',
    featured: true,
  },
  {
    id: 'ev-live-grills',
    kicker: 'Sigri & Street Bites',
    title: 'Live Charcoal & Grill Counters',
    subtitle: 'Sizzling tikkas, hot sliders & smoky street flames',
    image: IMAGES.miniTrayMeal,
    imageAlt: 'Miniature tasting tray of double slider and tiny fries held in hand',
    featured: false,
  },
  {
    id: 'ev-mishti-adda',
    kicker: 'Sweet & Clay Pour',
    title: 'Mishti Mukh & Kulhad Chai Adda',
    subtitle: 'Nolen gur sandesh, rasgulla & earthen clay chai',
    image: IMAGES.mishtiChai,
    imageAlt: 'Golden mini jalebi, nolen gur sandesh, and pouring clay kulhad chai',
    featured: false,
  },
  {
    id: 'ev-bengali-welcome',
    kicker: 'Festival of Colours',
    title: 'Spring Colours, Dhak & Bengali Welcome',
    subtitle: 'Chaat, thali, biryani, sweets, colour pots & Kolkata hospitality',
    image: IMAGES.miniChaatFlatlay,
    imageAlt: 'Colourful miniature Indian chaat baskets, Bengali thali, Mughlai biryani, and pastries',
    galleryImages: [
      {
        src: IMAGES.miniChaatFlatlay,
        alt: 'Miniature Indian street chaat baskets and vibrant spice bowls',
      },
      {
        src: IMAGES.bengaliThali,
        alt: 'Mini Bengali kansa thali with puffed luchis, kosha mangsho, and fish fry',
      },
      {
        src: IMAGES.mughlaiGrill,
        alt: 'Miniature copper-handi saffron Kolkata biryani and galouti kebab',
      },
      {
        src: IMAGES.miniPastriesPastel,
        alt: 'Colourful miniature pastries and festive sweet tasting bites',
      },
    ],
    featured: false,
  },
];

export const MARQUEE_STRIP = [
  { title: 'Puchka & Chaat', sub: 'From ₹30' },
  { title: 'Bengali Thali Bites', sub: 'Hot Luchi · Kosha' },
  { title: 'Sizzling Grill & Jhalmuri', sub: 'Charcoal Skillet' },
  { title: 'Mini Handi Biryani', sub: 'Steaming Kebabs' },
  { title: 'Live Hot Jalebi', sub: 'Fresh From Kadhai' },
  { title: 'South Indian Tiffin', sub: 'Mini Dosa · Idli' },
  { title: 'Matir Bhar Chai', sub: 'Steaming Pour' },
  { title: 'Steaming Momos', sub: 'Tangra Wok' },
];

export const CONCERT_NIGHTS = [
  { night: 0, label: 'All 5 Musical Nights', shortLabel: 'All 5 Nights' },
  { night: 1, label: 'Night 1 — Opening Gala & Colour Welcome', shortLabel: 'Night 1 · Gala' },
  { night: 2, label: 'Night 2 — Folk & Baul Colours', shortLabel: 'Night 2 · Folk' },
  { night: 3, label: 'Night 3 — Bollywood & Melody', shortLabel: 'Night 3 · Melody' },
  { night: 4, label: 'Night 4 — Rock, Fusion & Indie', shortLabel: 'Night 4 · Rock & Indie' },
  { night: 5, label: 'Night 5 — Grand Finale', shortLabel: 'Night 5 · Finale' },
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
  { title: 'Pocket-Friendly Entry', detail: 'Affordable prices for every family.' },
  { title: 'Family & Group Friendly', detail: 'Fun for kids, youth & seniors.' },
  { title: 'Online Booking', detail: 'Fast official partner checkout.' },
  { title: 'Digital QR-Code Pass', detail: 'Instant contactless gate entry.' },
];

export const CONTACT_TOPICS = [
  'Food Stall Registration',
  'Sponsorship Opportunities',
  'General Visitor Support',
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Choose Your Evening',
    detail: 'Pick your preferred festival night or family group pass once booking opens in March 2027.',
  },
  {
    step: '02',
    title: 'Complete Online Checkout',
    detail: 'Book securely through our official ticketing partner to receive your digital QR-code entry pass.',
  },
  {
    step: '03',
    title: 'Scan at Gate & Enjoy',
    detail: 'Show your QR pass at City Square Ground, walk into the concerts, and pay per miniature tasting bite.',
  },
] as const;

export const NAV_PRIMARY_LINKS = [
  { label: 'About', href: '#events' },
  { label: 'Food Stalls', href: '#food-gallery' },
  { label: 'Concert', href: '#concert' },
  { label: 'Booking', href: '#tickets' },
  { label: 'Find Us', href: '#how-to-reach' },
];

export const ALL_SECTION_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Carnival Events', href: '#events' },
  { label: 'Flavours of India', href: '#flavours-of-india' },
  { label: 'Food Gallery', href: '#food-gallery' },
  { label: '60 Food Stalls', href: '#stalls' },
  { label: 'Concert', href: '#concert' },
  { label: 'Concert Enquiries', href: '#concert-enquiries' },
  { label: 'Tickets', href: '#tickets' },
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

const STORAGE_KEY = 'gimff_kolkata_config_v11';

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
