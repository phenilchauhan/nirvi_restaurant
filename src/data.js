// All content lives here. Change a price or a night without touching layout.
const IMG = 'https://images.unsplash.com/photo-';
const url = (id, w = 900) => `${IMG}${id}?auto=format&fit=crop&w=${w}&q=80`;

export const restaurant = {
  name: 'Nirvi',
  tagline: 'Modern Indian kitchen & bar',
  phone: '+91 98765 43210',
  address: '14 Marine Walk, Besant Nagar, Chennai',
  hours: { open: '11:00', close: '23:30' },
  closedDay: 1, // Monday (0 = Sunday)
  whatsapp: '918108789081', // digits only, with country code
  whatsappDisplay: '+91 81087 89081',
};

// Opens WhatsApp with a ready message. Used by offers, nights and the booking form.
export const waLink = (text) =>
  `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(text)}`;

export const signatureDishes = [
  { id: 1, name: 'Paneer Tikka', price: 289, tag: 'Guest favourite', desc: 'Smoky tandoor-kissed paneer, charred peppers and mint chutney.', img: url('1567188040759-fb8a883dc6d8'), ingredients: ['Paneer', 'Pepper', 'Mint', 'Lime'] },
  { id: 2, name: 'Butter Chicken', price: 349, tag: 'Signature', desc: 'Silky tomato makhani, slow-cooked spices and a spoon of cream.', img: url('1603894584373-5ac82b2ae398'), ingredients: ['Tomato', 'Butter', 'Cream', 'Kasuri methi'] },
  { id: 3, name: 'Chilli Paneer', price: 269, tag: 'A little fire', desc: 'Crisp paneer tossed with peppers, garlic and a glossy chilli glaze.', img: url('1631452180519-c014fe946bc7'), ingredients: ['Paneer', 'Garlic', 'Red chilli', 'Spring onion'] },
  { id: 4, name: 'Hakka Noodles', price: 249, tag: 'Wok tossed', desc: 'Crisp vegetables, spring onion and our house wok sauce.', img: url('1585032226651-759b368d7246'), ingredients: ['Noodles', 'Cabbage', 'Soy', 'Spring onion'] },
  { id: 5, name: 'Masala Dosa', price: 179, tag: 'Crisp & golden', desc: 'Golden rice-lentil crepe, potato masala and coconut chutney.', img: url('1668236543090-82eba5ee5976'), ingredients: ['Rice', 'Potato', 'Mustard seed', 'Coconut'] },
  { id: 6, name: 'Idli Sambar', price: 129, tag: 'Comfort classic', desc: 'Soft steamed idlis, homestyle sambar and coconut chutney.', img: url('1589301760014-d929f3979dbc'), ingredients: ['Rice', 'Dal', 'Tamarind', 'Curry leaf'] },
  { id: 7, name: 'Margherita', price: 299, tag: 'Wood-fired', desc: 'Slow tomato, creamy mozzarella, basil and olive oil.', img: url('1574071318508-1cdbab80d002'), ingredients: ['Tomato', 'Mozzarella', 'Basil', 'Olive oil'] },
  { id: 8, name: 'Gulab Jamun', price: 119, tag: 'Sweet finish', desc: 'Warm cardamom dumplings in fragrant rose syrup.', img: url('1563245372-f21724e3856d'), ingredients: ['Milk', 'Cardamom', 'Rose', 'Pistachio'] },
];

export const orderTabs = ['To start', 'From the tandoor', 'Wok & noodles', 'Something sweet'];

export const orderDishes = [
  { id: 11, tab: 'To start', name: 'Dahi Puri', price: 159, img: url('1589301760014-d929f3979dbc', 400) },
  { id: 12, tab: 'To start', name: 'Paneer Tikka', price: 289, img: url('1567188040759-fb8a883dc6d8', 400) },
  { id: 13, tab: 'To start', name: 'Chilli Paneer', price: 269, img: url('1631452180519-c014fe946bc7', 400) },
  { id: 21, tab: 'From the tandoor', name: 'Butter Chicken', price: 349, img: url('1603894584373-5ac82b2ae398', 400) },
  { id: 22, tab: 'From the tandoor', name: 'Malai Kebab', price: 319, img: url('1504674900247-0877df9cc836', 400) },
  { id: 23, tab: 'From the tandoor', name: 'Tandoori Prawn', price: 449, img: url('1551218808-94e220e084d2', 400) },
  { id: 31, tab: 'Wok & noodles', name: 'Hakka Noodles', price: 249, img: url('1585032226651-759b368d7246', 400) },
  { id: 32, tab: 'Wok & noodles', name: 'Wok Fried Rice', price: 239, img: url('1600891964599-f61ba0e24092', 400) },
  { id: 33, tab: 'Wok & noodles', name: 'Masala Dosa', price: 179, img: url('1668236543090-82eba5ee5976', 400) },
  { id: 41, tab: 'Something sweet', name: 'Gulab Jamun', price: 119, img: url('1563245372-f21724e3856d', 400) },
  { id: 42, tab: 'Something sweet', name: 'Mango Kulfi', price: 149, img: url('1551024709-8f23befc6f87', 400) },
];

export const combos = [
  { id: 1, tag: "Chef's pick", name: 'Party box for four', desc: 'Two curries, dal, rice, breads and dessert.', price: 1499, old: 1899, rating: '4.9', img: url('1504674900247-0877df9cc836') },
  { id: 2, tag: 'Signature', name: 'Tandoor & rice for two', desc: 'Kebab platter, biryani and a shared dessert.', price: 899, old: 1099, rating: '4.8', img: url('1552566626-52f8b828add9') },
  { id: 3, tag: 'Date night', name: 'Wok & spritz for two', desc: 'Wok plates, noodles and two cocktails.', price: 1199, old: 1499, rating: '4.9', img: url('1470337458703-46ad1756a187') },
  { id: 4, tag: 'Group', name: 'Sunset table for six', desc: 'Sharing platters, biryani pot and drinks.', price: 2999, old: 3499, rating: '4.7', img: url('1528605248644-14dd04022da1') },
];

// The room, not the food: these are the corners guests can book.
export const strips = [
  { id: 1, name: 'Bar counter', img: '/img/room-bar.jpg' },
  { id: 2, name: 'Terrace', img: '/img/room-terrace.jpg' },
  { id: 3, name: 'Long tables', img: '/img/room-long.jpg' },
  { id: 4, name: 'Lounge', img: '/img/room-lounge.jpg' },
  { id: 5, name: "Chef's counter", img: '/img/room-chef.jpg' },
  { id: 6, name: 'Sunset deck', img: '/img/room-sunset.jpg' },
];

export const cocktails = [
  { id: 1, name: 'Saffron Sour', note: 'Saffron, gin, lemon, egg white', price: 495, img: url('1470337458703-46ad1756a187') },
  { id: 2, name: 'Tamarind Mule', note: 'Tamarind, vodka, ginger, soda', price: 465, img: url('1544145945-f90425340c7e') },
  { id: 3, name: 'Kokum Negroni', note: 'Kokum, gin, campari, vermouth', price: 525, img: url('1536935338788-846bb9981813') },
  { id: 4, name: 'Curry Leaf Gimlet', note: 'Curry leaf, gin, lime cordial', price: 495, img: url('1551024709-8f23befc6f87') },
  { id: 5, name: 'Rose & Cardamom', note: 'Rose, cardamom, vodka, cream', price: 515, img: url('1514362545857-3bc16c4c7d1b') },
  { id: 6, name: 'Mango Chilli Smash', note: 'Mango, chilli, rum, lime', price: 475, img: url('1476224203421-9ac39bcb3327') },
  { id: 7, name: 'Filter Coffee Martini', note: 'Filter coffee, vodka, jaggery', price: 545, img: url('1514933651103-005eec06c04b') },
  { id: 8, name: 'Neer More Spritz', note: 'Buttermilk, cumin, soda, lime', price: 395, img: url('1544145945-f90425340c7e') },
];

export const offers = [
  { id: 1, kicker: 'Weekend only', title: 'Tandoor brunch feast', sub: 'Saturday & Sunday, 11:00 – 15:00', save: 'Save 30%', img: url('1504674900247-0877df9cc836') },
  { id: 2, kicker: 'Every day', title: 'Happy hour at the bar', sub: '17:00 – 19:00 on all cocktails', save: '2 for 1', img: url('1470337458703-46ad1756a187') },
  { id: 3, kicker: 'For the table', title: 'Family biryani pot', sub: 'Serves four, with raita and salan', save: 'Save ₹400', img: url('1552566626-52f8b828add9') },
];

export const chapters = [
  {
    id: 'small', name: 'Small Plates', hindi: 'छोटी थाली', img: url('1547592180-85f173990554'),
    items: [
      { name: 'Dahi Puri', hindi: 'दही पूरी', price: 159, veg: true },
      { name: 'Paneer Tikka', hindi: 'पनीर टिक्का', price: 289, veg: true },
      { name: 'Chilli Paneer', hindi: 'चिल्ली पनीर', price: 269, veg: true },
      { name: 'Tandoori Prawn', hindi: 'तंदूरी झींगा', price: 449, veg: false },
      { name: 'Malai Kebab', hindi: 'मलाई कबाब', price: 319, veg: false },
    ],
  },
  {
    id: 'tandoor', name: 'From the Tandoor', hindi: 'तंदूर', img: url('1567188040759-fb8a883dc6d8'),
    items: [
      { name: 'Butter Chicken', hindi: 'बटर चिकन', price: 349, veg: false },
      { name: 'Dal Makhani', hindi: 'दाल मखनी', price: 259, veg: true },
      { name: 'Murgh Malai', hindi: 'मुर्ग़ मलाई', price: 379, veg: false },
      { name: 'Bharwan Aloo', hindi: 'भरवां आलू', price: 279, veg: true },
      { name: 'Naan & Butter', hindi: 'नान', price: 79, veg: true },
    ],
  },
  {
    id: 'curries', name: 'Curries', hindi: 'करी', img: url('1603894584373-5ac82b2ae398'),
    items: [
      { name: 'Kadai Paneer', hindi: 'कड़ाही पनीर', price: 299, veg: true },
      { name: 'Chettinad Chicken', hindi: 'चेट्टीनाड', price: 369, veg: false },
      { name: 'Kokum Fish Curry', hindi: 'कोकम मछली', price: 419, veg: false },
      { name: 'Palak Tofu', hindi: 'पालक टोफू', price: 289, veg: true },
      { name: 'Sambar', hindi: 'सांबार', price: 189, veg: true },
    ],
  },
  {
    id: 'rice', name: 'Rice & Breads', hindi: 'चावल', img: url('1552566626-52f8b828add9'),
    items: [
      { name: 'Hyderabadi Biryani', hindi: 'बिरयानी', price: 399, veg: false },
      { name: 'Veg Biryani', hindi: 'सब्ज़ी बिरयानी', price: 329, veg: true },
      { name: 'Wok Fried Rice', hindi: 'फ्राइड राइस', price: 239, veg: true },
      { name: 'Laccha Paratha', hindi: 'लच्छा पराठा', price: 89, veg: true },
      { name: 'Masala Dosa', hindi: 'मसाला डोसा', price: 179, veg: true },
    ],
  },
  {
    id: 'sweet', name: 'Bar & Desserts', hindi: 'मिठाई', img: url('1563245372-f21724e3856d'),
    items: [
      { name: 'Gulab Jamun', hindi: 'गुलाब जामुन', price: 119, veg: true },
      { name: 'Mango Kulfi', hindi: 'आम कुल्फी', price: 149, veg: true },
      { name: 'Kokum Negroni', hindi: 'नेग्रोनी', price: 525, veg: true },
      { name: 'Saffron Sour', hindi: 'सैफ्रन सॉर', price: 495, veg: true },
      { name: 'Filter Coffee Martini', hindi: 'कॉफ़ी मार्टिनी', price: 545, veg: true },
    ],
  },
];

export const nights = [
  { id: 1, day: 'Sun', name: 'Sunset Sessions', when: 'Sunday · 17:00', desc: 'Slow house, cold drinks and the sea going gold.', img: url('1514933651103-005eec06c04b') },
  { id: 2, day: 'Wed', name: 'Ladies Night', when: 'Wednesday · 19:00', desc: 'Three cocktails on the house for every table of three.', img: url('1544145945-f90425340c7e') },
  { id: 3, day: 'Thu', name: 'Sitar & Sips', when: 'Thursday · 20:00', desc: 'A live sitar set between the first and second course.', img: url('1414235077428-338989a2e8c0') },
  { id: 4, day: 'Fri', name: 'Neon Fridays', when: 'Friday · 21:00', desc: 'The bar goes neon. Resident DJ, late kitchen.', img: url('1470337458703-46ad1756a187') },
  { id: 5, day: 'Sat', name: 'Live Sets', when: 'Saturday · 21:30', desc: 'A new band every week, on the terrace stage.', img: url('1528605248644-14dd04022da1') },
  { id: 6, day: 'Sun', name: 'Sunday Brunch', when: 'Sunday · 11:00', desc: 'Tandoor counter, dosa griddle and endless filter coffee.', img: url('1504674900247-0877df9cc836') },
];

export const zones = [
  { id: 'bar', name: 'Bar counter', img: '/img/room-bar.jpg' },
  { id: 'terrace', name: 'Terrace', img: '/img/room-terrace.jpg' },
  { id: 'lounge', name: 'Lounge', img: '/img/room-lounge.jpg' },
  { id: 'deck', name: 'Sunset deck', img: '/img/room-sunset.jpg' },
];

export const money = n => `₹${n}`;
