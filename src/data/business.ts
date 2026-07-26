export type NavigationItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: 'instagram' | 'facebook' | 'maps';
};

export type OpeningHour = {
  day: string;
  hours: string;
};

export type MenuItem = {
  name: string;
  price: string;
  description: string;
  dietary?: Array<'vegetarian' | 'vegan' | 'seasonal'>;
};

export type MenuCategory = {
  title: string;
  description: string;
  items: MenuItem[];
};

export type MenuNotice = {
  title: string;
  items: string[];
  note: string;
};

export type FeaturedItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  label: string;
  dietary?: string;
};

export type Benefit = {
  title: string;
  description: string;
  icon: 'coffee' | 'croissant' | 'leaf' | 'wifi';
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  span?: string;
};

export type Testimonial = {
  name: string;
  context: string;
  quote: string;
  service: string;
  rating: number;
};

export type BookingContent = {
  eyebrow: string;
  title: string;
  body: string;
  reservationUrl: string;
  phoneHref: string;
  emailHref: string;
  confirmationCopy: string;
  reminder: string;
  formAction: string;
  formTitle: string;
  supportNote: string;
};

export type ValueItem = {
  title: string;
  description: string;
};

const baseSiteUrl = import.meta.env.PUBLIC_SITE_URL || 'https://aurora-cafe.vercel.app';
export const siteUrl = baseSiteUrl.endsWith('/') ? baseSiteUrl : `${baseSiteUrl}/`;
const bookingUrl = import.meta.env.PUBLIC_BOOKING_URL || 'https://auroracafe.pl/reservations';
const contactFormEndpoint = import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT || '';
const analyticsId = import.meta.env.PUBLIC_ANALYTICS_ID || '';

export const businessName = 'Aurora Café';
export const tagline = 'Coffee, brunch and slow mornings in Warsaw.';
export const description =
  'Aurora Café is a modern independent speciality coffee shop in Warsaw, serving carefully sourced coffee, seasonal brunch and freshly baked pastries in a calm, editorial setting.';
export const address = 'ul. Mokotowska 24, 00-561 Warsaw, Poland';
export const phone = '+48 123 456 789';
export const email = 'hello@auroracafe.pl';
export const phoneHref = `tel:${phone.replace(/\s/g, '')}`;
export const emailHref = `mailto:${email}`;
export const announcement = 'Weekend brunch served Saturday and Sunday until 15:00.';
export const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=ul.+Mokotowska+24,+00-561+Warsaw,+Poland';
export const mapEmbedUrl =
  'https://www.google.com/maps?q=ul.+Mokotowska+24,+00-561+Warsaw,+Poland&output=embed';
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/auroracafewarsaw', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com/auroracafewarsaw', icon: 'facebook' },
  { label: 'Google Maps', href: mapUrl, icon: 'maps' },
];

export const navigation: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
  { label: 'Book a Table', href: '#book' },
];

export const openingHours: OpeningHour[] = [
  { day: 'Monday–Friday', hours: '07:30–20:00' },
  { day: 'Saturday–Sunday', hours: '08:30–21:00' },
];

export const hero = {
  eyebrow: 'SPECIALITY COFFEE & BRUNCH IN WARSAW',
  title: 'Your favourite corner for coffee, brunch and conversation.',
  subtitle:
    'Seasonal brunch, freshly baked pastries and carefully sourced coffee served every day in the heart of Warsaw.',
  primaryCta: 'View Our Menu',
  secondaryCta: 'Visit the Café',
  tertiaryCta: 'Book a Table',
  hoursBadge: 'Monday–Friday 07:30–20:00 · Saturday–Sunday 08:30–21:00',
  trustBadge: 'Rated 4.9 by local clients',
  trust: [
    'Locally roasted coffee',
    'Fresh pastries every morning',
    'Vegetarian options',
    'Laptop-friendly weekdays',
  ],
  image: {
    src: '/images/hero/aurora-cafe-hero.svg',
    alt: 'Warm editorial photograph of the Aurora Café interior with coffee, pastries and soft morning light',
  },
};

export const menuNotice: MenuNotice = {
  title: 'Vegetarian and vegan choices are available across the menu.',
  items: ['Vegetarian options', 'Vegan options', 'Ask staff about allergens'],
  note: 'If you have dietary requirements, let the team know and we will guide you through the menu.',
};

export const menuCategories: MenuCategory[] = [
  {
    title: 'Coffee',
    description: 'House espresso drinks and filtered coffee made for slow mornings and attentive work sessions.',
    items: [
      { name: 'Espresso', price: '12 PLN', description: 'Short, direct and balanced with a clean finish.', dietary: ['vegan'] },
      { name: 'Americano', price: '14 PLN', description: 'A long black cup with a gentle roast profile.', dietary: ['vegan'] },
      { name: 'Cappuccino', price: '17 PLN', description: 'Silky milk texture with a soft, rounded body.', dietary: ['vegetarian'] },
      { name: 'Flat White', price: '18 PLN', description: 'A strong espresso note softened by velvety milk.', dietary: ['vegetarian'] },
      { name: 'Filter Coffee', price: '18 PLN', description: 'Rotating single-origin brew served by the cup or carafe.', dietary: ['vegan'] },
    ],
  },
  {
    title: 'Seasonal',
    description: 'Limited drinks inspired by the season and built around small-batch ingredients.',
    items: [
      { name: 'Pistachio Latte', price: '22 PLN', description: 'Creamy espresso with house pistachio syrup and a nutty finish.', dietary: ['vegetarian', 'seasonal'] },
      { name: 'Orange Cold Brew', price: '21 PLN', description: 'Bright citrus and cold brew with a refreshing, light profile.', dietary: ['vegan', 'seasonal'] },
      { name: 'Vanilla Matcha', price: '22 PLN', description: 'Soft vanilla and ceremonial matcha finished with oat milk.', dietary: ['vegan', 'seasonal'] },
    ],
  },
  {
    title: 'Breakfast & Brunch',
    description: 'Thoughtful plates for mornings that become longer lunches.',
    items: [
      { name: 'Avocado Toast', price: '34 PLN', description: 'Sourdough, avocado, herbs and a squeeze of lemon.', dietary: ['vegan'] },
      { name: 'Turkish Eggs', price: '36 PLN', description: 'Poached eggs, whipped yoghurt, dill oil and toasted bread.', dietary: ['vegetarian'] },
      { name: 'French Toast', price: '35 PLN', description: 'Thick brioche with berries, maple syrup and cream.', dietary: ['vegetarian'] },
      { name: 'Breakfast Croissant', price: '31 PLN', description: 'Flaky croissant with egg, cheese and greens.', dietary: ['vegetarian'] },
    ],
  },
  {
    title: 'Bakery',
    description: 'Pastries and cakes baked each morning with local flour, butter and fruit.',
    items: [
      { name: 'Butter Croissant', price: '14 PLN', description: 'Light, flaky and served warm from the oven.', dietary: ['vegetarian'] },
      { name: 'Cinnamon Bun', price: '16 PLN', description: 'Soft rolled dough with cinnamon sugar and vanilla glaze.', dietary: ['vegetarian'] },
      { name: 'Seasonal Tart', price: '18 PLN', description: 'A fruit-led tart that changes with the market and season.', dietary: ['vegetarian', 'seasonal'] },
    ],
  },
];

export const featuredItems: FeaturedItem[] = [
  {
    name: 'Pistachio Latte',
    description: 'Silky espresso, pistachio sweetness and a gentle nutty finish made for unhurried afternoons.',
    price: '22 PLN',
    image: '/images/featured/pistachio-latte.svg',
    alt: 'Pistachio latte in a ceramic cup on a warm café table',
    label: 'Seasonal favourite',
    dietary: 'Vegetarian',
  },
  {
    name: 'Turkish Eggs',
    description: 'Poached eggs, whipped yoghurt and herb oil with sourdough for dipping.',
    price: '36 PLN',
    image: '/images/featured/turkish-eggs.svg',
    alt: 'Turkish eggs plated with herbs, yoghurt and sourdough at Aurora Café',
    label: 'Weekend brunch',
    dietary: 'Vegetarian',
  },
  {
    name: 'Cinnamon Bun',
    description: 'Soft, sticky and lightly spiced, finished with a cardamom glaze and sea salt butter.',
    price: '16 PLN',
    image: '/images/featured/cinnamon-bun.svg',
    alt: 'Fresh cinnamon bun on a ceramic plate beside an espresso cup',
    label: 'Baked fresh daily',
    dietary: 'Vegetarian',
  },
];

export const about = {
  eyebrow: 'About Aurora',
  title: 'A neighbourhood café for coffee, brunch and calm conversation.',
  body:
    'Aurora Café was created as a neighbourhood space for thoughtful coffee, relaxed brunches and unhurried conversations. We work with independent roasters, local bakeries and seasonal ingredients to create a menu that feels familiar but considered.',
  image: {
    src: '/images/about/aurora-cafe-about.svg',
    alt: 'Warm and minimal interior of a Warsaw café with light wood furniture and pastries on the counter',
  },
  values: [
    { title: 'Carefully sourced coffee', description: 'Espresso and filter beans selected for clarity, balance and seasonal character.' },
    { title: 'Seasonal ingredients', description: 'Brunch and bakery items change with what tastes best, not with what is easy.' },
    { title: 'Local suppliers', description: 'We work with local bakeries, produce growers and independent roasters.' },
    { title: 'Friendly service', description: 'The pace is calm, the greeting is warm and the focus stays on your experience.' },
    { title: 'Relaxed atmosphere', description: 'Plenty of space, soft music and a room designed to linger in comfortably.' },
  ] satisfies ValueItem[],
};

export const benefits: Benefit[] = [
  {
    title: 'Speciality coffee',
    description: 'Carefully brewed espresso and filter coffee served with a steady, thoughtful hand.',
    icon: 'coffee',
  },
  {
    title: 'Fresh daily baking',
    description: 'Pastries and cakes arrive warm from the oven every morning.',
    icon: 'croissant',
  },
  {
    title: 'Seasonal brunch',
    description: 'Curated plates that feel light, fresh and satisfying without feeling overworked.',
    icon: 'leaf',
  },
  {
    title: 'Comfortable workspace',
    description: 'Weekdays are laptop-friendly, with reliable Wi-Fi and an easygoing rhythm.',
    icon: 'wifi',
  },
];

export const brunchFeature = {
  eyebrow: 'Weekend brunch',
  title: 'Weekend brunch at Aurora',
  subtitle: 'Slow mornings, fresh plates and coffee worth staying for.',
  body:
    'Serve yourself a slower start to the weekend with signature plates, small-batch pastries and drinks built for staying awhile.',
  bullets: ['Saturday and Sunday', 'Served until 15:00', 'Vegetarian options', 'Table booking available'],
  image: {
    src: '/images/brunch/weekend-brunch.svg',
    alt: 'Weekend brunch table with eggs, sourdough and coffee in a warm café setting',
  },
};

export const gallery: GalleryImage[] = [
  {
    src: '/images/gallery/coffee-prep.svg',
    alt: 'Barista preparing espresso with a polished machine and ceramic cups',
    caption: 'Coffee preparation',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: '/images/gallery/cafe-interior.svg',
    alt: 'Editorial view of the Aurora Café interior with warm light and minimalist seating',
    caption: 'Café interior',
  },
  {
    src: '/images/gallery/pastries.svg',
    alt: 'Fresh pastries displayed on a counter inside Aurora Café',
    caption: 'Pastries',
  },
  {
    src: '/images/gallery/brunch-dishes.svg',
    alt: 'Colourful brunch plates with eggs, herbs and sourdough on a small table',
    caption: 'Brunch dishes',
    span: 'md:col-span-2',
  },
  {
    src: '/images/gallery/seating-area.svg',
    alt: 'Quiet seating area with timber tables, soft chairs and daylight through large windows',
    caption: 'Seating area',
  },
  {
    src: '/images/gallery/lifestyle.svg',
    alt: 'Couple chatting over coffee and pastries in a relaxed café atmosphere',
    caption: 'Lifestyle atmosphere',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Marta K.',
    context: 'Remote work mornings',
    quote:
      'I came for coffee and ended up staying half the day. The space feels calm, the Wi-Fi is solid and the cappuccino is consistently excellent.',
    service: 'Flat White and filter coffee',
    rating: 5,
  },
  {
    name: 'Piotr L.',
    context: 'Weekend brunch',
    quote:
      'The brunch plates feel thoughtful without being fussy. Everything tasted fresh and the pacing of the service made the meal feel unrushed.',
    service: 'Turkish Eggs and Orange Cold Brew',
    rating: 5,
  },
  {
    name: 'Anna S.',
    context: 'Coffee and pastries',
    quote:
      'The pastries were still warm, the filter coffee tasted clean and bright, and the staff made the whole visit feel easy.',
    service: 'Cinnamon Bun and Espresso',
    rating: 5,
  },
];

export const testimonialsNote = 'Sample reviews for demonstration purposes';

export const visit = {
  eyebrow: 'Visit us',
  title: 'Easy to find on Mokotowska Street.',
  body:
    'A short walk from Plac Zbawiciela, with tram and metro connections nearby. The café is designed for an easy stop on the way to work or a longer weekend visit.',
  note: 'A calm stop in central Warsaw with space for a quiet cup, laptop time or a slow brunch.',
  mapLabel: 'Open Aurora Café in Google Maps',
  mapUrl,
  mapVisual: '/images/map-placeholder.svg',
};

export const booking: BookingContent = {
  eyebrow: 'Book a table',
  title: 'Reserve a quiet table or plan brunch ahead.',
  body:
    'Choose the booking method that fits your day—online, by phone or by email. We keep the process simple so planning a visit feels easy.',
  reservationUrl: bookingUrl,
  phoneHref,
  emailHref,
  confirmationCopy: 'Thanks — your table request has been received. We will confirm shortly during opening hours.',
  reminder: 'For weekend brunch, it helps to book ahead. Saturday and Sunday service runs until 15:00.',
  formAction: '#',
  formTitle: 'Book a table',
  supportNote: 'If online bookings are not convenient, you can call or email us directly during opening hours.',
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Say hello, ask about allergens or plan a private meet-up.',
  body:
    'We answer messages during opening hours and can help with table requests, dietary questions and group visits.',
  formEndpoint: contactFormEndpoint,
  successMessage: 'Thanks — we have received your message and will reply during opening hours.',
  note: 'For large groups or special seating requests, contact us a little earlier and we will do our best to help.',
};

export const footer = {
  description:
    'Aurora Café is a calm Warsaw coffee shop for speciality coffee, seasonal brunch and easy conversation.',
  openingHours,
};

export const seo = {
  siteName: businessName,
  title: 'Aurora Café | Speciality Coffee & Brunch in Warsaw',
  description:
    'Aurora Café serves speciality coffee, brunch and fresh pastries in Warsaw. Visit for slow mornings, comfortable workspace and relaxed conversation.',
  canonical: siteUrl,
  ogImage: '/og-image.svg',
  twitterImage: '/og-image.svg',
  imageAlt: 'Aurora Café premium website preview with coffee, brunch and warm interiors',
};

export const legal = {
  displayName: businessName,
  address,
  businessDescription: description,
  note: 'This is demo copy and should be reviewed before production use.',
};

export const analytics = {
  enabled: Boolean(analyticsId),
  id: analyticsId,
  provider: 'manual',
};

export const conversionLabels = {
  heroMenu: 'hero-menu',
  heroVisit: 'hero-visit',
  headerBooking: 'header-booking',
  brunchBooking: 'brunch-booking',
  contactSubmit: 'contact-submit',
  mapLink: 'map-link',
  phoneLink: 'phone-link',
  bookingReservation: 'booking-reservation',
} as const;
