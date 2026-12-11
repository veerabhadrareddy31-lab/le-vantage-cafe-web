/* ===================================================================
   LÉ VANTAGE — SITE CONTENT
   ===================================================================
   This file holds everything a non-developer would ever need to edit:
   business info, contact details, menu items/prices, and the amenities
   listed in "The Experience" section.

   IMPORTANT: this file is DATA ONLY — plain objects and arrays, no
   page-building logic. It's loaded before main.js (see index.html),
   which reads these variables to build the page. You should never
   need to touch main.js or style.css just to update a phone number,
   a menu price, or an amenity.

   Nothing here is fetched from a server or database — it's plain,
   static, trusted content maintained by the site owner. If a contact
   form or any visitor-submitted content is ever added, that input
   must be validated/sanitized separately; it should NOT be merged
   into this trusted config file.
   =================================================================== */

/* ---------- BUSINESS INFO ----------
   Also see index.html's Visit section: the Directions/Call buttons are
   hardcoded there on purpose (so they still work if JS fails to load),
   so if you change these values, update both places. Source: the
   café's own listing (levantagecafebar.com/contact), cross-checked
   against independent public directories (LBB, District.in, Justdial,
   Mappls). Verify with the café directly before changing. */
const CONFIG = {
  name: 'LÉ VANTAGE Café Bar',
  phoneDisplay: '+91 91211 91782',
  phoneE164: '+919121191782',           // used for the tel: link — digits only, with country code
  addressLine: '197/A & 197, Road No 13, Jubilee Hills, Hyderabad, Telangana 500033',
  locationShort: 'Jubilee Hills, Hyderabad',
  // Google Maps "Directions" link using the URL-based Maps API — no API key needed/exposed.
  // If the café's listed address ever changes, update mapsQuery to match exactly.
  mapsQuery: 'LÉ VANTAGE Café Bar, 197 Road No 13, Jubilee Hills, Hyderabad, Telangana 500033',
};
CONFIG.mapsDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(CONFIG.mapsQuery);
CONFIG.telUrl = 'tel:' + CONFIG.phoneE164;

/* ---------- MENU (real items & prices) ----------
   To add a category: copy one { id, label, photo, alt, items } block
   and give it a unique id. To add an item: copy one { n, note, p }
   line inside that category's items array — "note" is optional. */
const MENU = [
  { id:'coffee', label:'Coffee', photo:'assets/coffee.jpg', alt:'Irish coffee in a glass mug', items:[
    {n:'Espresso', p:245},
    {n:'Cappuccino', note:'Hot or cold', p:265},
    {n:'Flat White', p:265},
    {n:'Marocchino Con Nutella', note:'Espresso with nutella', p:325},
    {n:'Irish Coffee', note:'Includes Jameson Irish whisky', p:395},
    {n:'Affogato', p:325},
    {n:'Hot Chocolate, Marshmallow Fluff', note:'LÉ special homemade — a must try', p:395},
  ]},
  { id:'coldbrew', label:'Cold Brew', photo:'assets/frappe.jpg', alt:'Iced coffee drinks on a wooden table', items:[
    {n:'Virgin Cold Brew', p:300},
    {n:'Cold Brew, Coconut Milk', note:'Home made coconut milk', p:325},
    {n:'Vietnamese Iced Coffee', p:345},
    {n:'Vanilla Bourbon Cold Brew', p:395},
    {n:'Hazelnut Cold Brew', p:395},
  ]},
  { id:'tea', label:'Tea & Kombucha', photo:'assets/drinks.jpg', alt:'Wine and a mocktail on the table', items:[
    {n:'Moroccan Mint', note:'Whole leaf, served in kettle', p:395},
    {n:'Kashmiri Kahwa', p:405},
    {n:'Blooming Tea', note:'Flower bud', p:405},
    {n:'Hibiscus', p:395},
    {n:'Kombucha — Ginger Lemon', p:400},
    {n:'Kombucha — Blueberry Rose', p:400},
  ]},
  { id:'plates', label:'Plates', photo:'assets/plates.jpg', alt:'Fried egg breakfast plate', items:[
    {n:'American Breakfast', note:'Eggs, hash browns, bacon, chicken sausage, pancakes', p:525},
    {n:'Shakshuka', note:'Poached eggs in tomato & pepper sauce', p:425},
    {n:'Turkish Eggs', note:'Over Greek yoghurt, chili butter', p:355},
    {n:'Eggs Bacon Benedict', note:'Classic hollandaise, micro greens', p:375},
    {n:'Kheema Phulka', note:'Spiced mutton, multigrain phulka', p:495},
  ]},
  { id:'salads', label:'Salads', photo:'assets/salads.jpg', alt:'Grilled chicken with roasted vegetables', items:[
    {n:'Mediterranean Burrata', note:'Romaine, cherry tomato, orange, olives', p:395},
    {n:'Grilled Halloumi & Veggies', note:'Seasonal roasted vegetables, hummus', p:425},
    {n:'Rocket Pear and Parmesan', note:'Candied walnuts, balsamic glaze', p:355},
  ]},
  { id:'sandwiches', label:'Sandwiches', photo:'assets/sandwiches.jpg', alt:'Grilled sandwich with fries and dips', items:[
    {n:'Italian Caprese Croissant', note:'Mozzarella, basil pesto, pistachio sauce', p:470},
    {n:'Egg & Mortadella', note:'Whole grain, thousand island dip', p:495},
    {n:'Burrata Open Sandwich', note:'Cherry tomato-olive salsa, sweet potato chips', p:485},
  ]},
  { id:'desserts', label:'Desserts', photo:'assets/desserts.jpg', alt:'Slice of cheesecake with berry compote', items:[
    {n:'Kahlua Chocolate Mousse', p:265},
    {n:'Banana Flambé', note:'Caramelized in rum, served with ice cream', p:255},
    {n:'Crème Caramel', p:245},
  ]},
];

/* ---------- AMENITIES (scrolling ticker, from the café's Features listing) ---------- */
const AMENITIES = ['Outdoor Seating','Rooftop Seating','Private Dining Room','Great Coffee','Great Wine List',
  'Great Tea Selection','Cocktails & Spirits','Vegetarian Options','Vegan Options','Dog-Friendly',
  'Reservations Recommended','Good for Working on Laptop'];

/* ---------- EXPERIENCE (the 4-column grid, from the same Features listing) ---------- */
const EXPERIENCE = [
  { h:'Atmosphere', items:['Cozy & romantic','Upmarket, trendy','Good for groups','Good for solo dining'] },
  { h:'Seating', items:['Outdoor seating','Rooftop seating','Private dining room','Wheelchair-accessible seating'] },
  { h:'On the list', items:['Wine, beer & cocktails','Coffee & tea selection','Vegetarian options','Vegan options'] },
  { h:'Good to know', items:['Reservations recommended','Dogs allowed, in & out','Free & valet parking','Cards & NFC payments'] },
];
