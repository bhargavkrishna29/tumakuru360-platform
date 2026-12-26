import type { PhotoId } from './photos';

export type Block =
  | { type: 'prices'; title: string; note?: string; groups: { name: string; items: [name: string, detail: string, price: string][] }[] }
  | { type: 'facts'; items: [value: string, label: string][] }
  | { type: 'table'; title: string; head: string[]; rows: string[][] }
  | { type: 'features'; title: string; items: [title: string, text: string][] }
  | { type: 'photo'; photo: PhotoId; title: string; text: string };

export type Design = {
  kind: string;
  /** Value accepted by /directory/?category= */
  category: string;
  label: string;
  labelKn: string;
  name: string;
  kn: string;
  photo: PhotoId;
  hero: 'full' | 'split' | 'poster';
  headline: string;
  intro: string;
  /** What the main button does for the business's customers. */
  action: string;
  /** Selling points of this design, for the business owner. */
  includes: string[];
  blocks: Block[];
  hours: [string, string][];
};

// Every business below is made up. Prices, hours and capacities are samples.
export const designs: Design[] = [
  {
    kind: 'restaurant',
    category: 'restaurants',
    label: 'Restaurants',
    labelKn: 'ಹೋಟೆಲ್‌ಗಳು',
    name: 'Namma Ruchi',
    kn: 'ನಮ್ಮ ರುಚಿ',
    photo: 'dosa',
    hero: 'full',
    headline: 'Crisp dosas, from the first bell to the last bus.',
    intro: 'South Indian vegetarian tiffin and full meals, cooked fresh through the day.',
    action: 'Order on WhatsApp',
    includes: ['Digital menu with prices', 'WhatsApp ordering', 'QR code for tables'],
    blocks: [
      {
        type: 'prices',
        title: 'Today’s menu',
        groups: [
          { name: 'Tiffin', items: [['Masala dosa', 'Potato palya, red chutney', '₹70'], ['Thatte idli', 'Two, with sambar and chutney', '₹50'], ['Idli vada', 'One plate', '₹60'], ['Set dosa', 'Three, with saagu', '₹65']] },
          { name: 'Meals and coffee', items: [['South Indian meals', 'Served 12 to 3.30', '₹140'], ['Ragi mudde meals', 'With soppina saaru', '₹120'], ['Curd rice', 'With pickle', '₹60'], ['Filter coffee', 'By two is fine', '₹20']] },
        ],
      },
      { type: 'photo', photo: 'meals', title: 'Lunch on a leaf', text: 'Party orders and leaf meals for family functions, with a day’s notice.' },
    ],
    hours: [['Every day', '7 AM – 9.30 PM'], ['Lunch', '12 – 3.30 PM']],
  },
  {
    kind: 'marriage-hall',
    category: 'marriage-halls',
    label: 'Marriage halls',
    labelKn: 'ಕಲ್ಯಾಣ ಮಂಟಪಗಳು',
    name: 'Sri Lakshmi Convention Hall',
    kn: 'ಶ್ರೀ ಲಕ್ಷ್ಮಿ ಕಲ್ಯಾಣ ಮಂಟಪ',
    photo: 'mandap',
    hero: 'poster',
    headline: 'Two families, one roof, room for everyone.',
    intro: 'A wedding hall with a separate dining floor, guest rooms and parking.',
    action: 'Check your date',
    includes: ['Photo gallery', 'Date enquiry on WhatsApp', 'Capacity and facilities at a glance'],
    blocks: [
      { type: 'facts', items: [['500', 'guests in the main hall'], ['200', 'at each dining sitting'], ['8', 'rooms for both families'], ['100', 'car parking spaces']] },
      { type: 'features', title: 'What the day includes', items: [['Stage and mandap', 'Bring your decorator, or ask for ours.'], ['Kitchen', 'Full kitchen and store room for your caterer.'], ['Power backup', 'Generator for the hall, lift and dining floor.'], ['Bride and groom rooms', 'Attached bathrooms and mirrors, next to the stage.']] },
      { type: 'table', title: 'Ways to book', head: ['Booking', 'Timing', 'Suits'], rows: [['Full wedding', '4 PM to 4 PM next day', 'Reception and muhurtha'], ['One day', '6 AM to 6 PM', 'Muhurtha only'], ['Evening', '4 PM to 11 PM', 'Receptions, engagements']] },
    ],
    hours: [['Visits', 'Every day, 10 AM – 7 PM']],
  },
  {
    kind: 'clinic',
    category: 'healthcare',
    label: 'Healthcare',
    labelKn: 'ಆರೋಗ್ಯ',
    name: 'Sri Health Clinic',
    kn: 'ಶ್ರೀ ಹೆಲ್ತ್ ಕ್ಲಿನಿಕ್',
    photo: 'clinic',
    hero: 'split',
    headline: 'See a doctor without the long wait.',
    intro: 'A family clinic for everyday illness, children’s health and regular check-ups.',
    action: 'Ask for an appointment',
    includes: ['Appointment requests', 'Consulting hours', 'Map and directions'],
    blocks: [
      { type: 'features', title: 'What we treat', items: [['General consultation', 'Fever, infections, aches and follow-up visits.'], ['Child health', 'Growth checks and common childhood illness.'], ['Diabetes and BP', 'Regular monitoring and medicine review.'], ['Health check-ups', 'Basic tests, with the report explained to you.']] },
      { type: 'table', title: 'Consulting hours', head: ['Day', 'Morning', 'Evening'], rows: [['Monday to Friday', '9 AM – 1 PM', '5 PM – 8 PM'], ['Saturday', '9 AM – 1 PM', 'Closed'], ['Sunday', 'Closed', 'Closed']] },
    ],
    hours: [['Mon – Fri', '9 AM – 1 PM, 5 – 8 PM'], ['Saturday', '9 AM – 1 PM']],
  },
  {
    kind: 'silks',
    category: 'shops',
    label: 'Shops',
    labelKn: 'ಅಂಗಡಿಗಳು',
    name: 'Kalpataru Silks',
    kn: 'ಕಲ್ಪತರು ಸಿಲ್ಕ್ಸ್',
    photo: 'silk',
    hero: 'poster',
    headline: 'The saree she’ll keep for her daughter.',
    intro: 'Silk and cotton sarees for weddings, festivals and every day.',
    action: 'Ask about a saree',
    includes: ['Collections with prices', 'Enquiry for each product', 'Festival offers banner'],
    blocks: [
      {
        type: 'prices',
        title: 'Collections',
        groups: [
          { name: 'Weddings', items: [['Bridal silk', 'Heavy zari border and pallu', 'from ₹12,000'], ['Mysore silk', 'Plain body, gold zari', 'from ₹6,500'], ['Gifting silk', 'For family and guests', 'from ₹2,200']] },
          { name: 'Every day', items: [['Handloom cotton', 'Light, washable', 'from ₹850'], ['Silk cotton', 'Office and functions', 'from ₹1,600'], ['Blouse stitching', 'Ready in five days', 'from ₹450']] },
        ],
      },
      { type: 'features', title: 'In the shop', items: [['Wedding trousseau', 'Sit with your family and choose together.'], ['Video call viewing', 'We’ll open the sarees for relatives who live away.'], ['Fall and pico', 'Done while you wait.']] },
    ],
    hours: [['Mon – Sat', '10 AM – 9 PM'], ['Sunday', '10 AM – 2 PM']],
  },
  {
    kind: 'homestay',
    category: 'stays',
    label: 'Homestays',
    labelKn: 'ಹೋಂಸ್ಟೇಗಳು',
    name: 'Betta Mane Homestay',
    kn: 'ಬೆಟ್ಟ ಮನೆ',
    photo: 'homestay',
    hero: 'full',
    headline: 'Wake up to the hills, an hour or two from Bengaluru.',
    intro: 'Three rooms, home-cooked food and an early start for the Devarayanadurga climb.',
    action: 'Check room dates',
    includes: ['Room pages with rates', 'Booking enquiry', 'Nearby places guide'],
    blocks: [
      {
        type: 'prices',
        title: 'Rooms',
        note: 'Breakfast included',
        groups: [
          { name: 'Per night', items: [['Garden room', 'Two guests, attached bath', '₹1,800'], ['Hill view room', 'Two guests, balcony', '₹2,400'], ['Family room', 'Four guests', '₹3,200']] },
          { name: 'Extras', items: [['Village lunch', 'Ragi mudde, seasonal saaru', '₹200'], ['Dinner', 'Vegetarian', '₹200'], ['Guided morning trek', 'Up to six people', '₹600']] },
        ],
      },
      { type: 'features', title: 'Close by', items: [['Devarayanadurga', 'Hill temples and sunrise views.'], ['Namada Chilume', 'A forest spring with a Ramayana story.'], ['Shivagange', 'Cave temple and a steep climb.']] },
    ],
    hours: [['Check-in', 'from 1 PM'], ['Check-out', 'by 11 AM']],
  },
  {
    kind: 'coaching',
    category: 'education',
    label: 'Coaching',
    labelKn: 'ಕೋಚಿಂಗ್',
    name: 'Vidya Path Academy',
    kn: 'ವಿದ್ಯಾ ಪಥ',
    photo: 'classroom',
    hero: 'split',
    headline: 'Small batches. Every doubt answered.',
    intro: 'Tuition for classes 8 to 12 in science and maths, in Kannada and English.',
    action: 'Book a free class',
    includes: ['Course and batch timetable', 'Admission enquiry', 'Notices for parents'],
    blocks: [
      { type: 'table', title: 'Batches', head: ['Class', 'Subjects', 'Timing'], rows: [['8 and 9', 'Maths, science', '4.30 – 6 PM'], ['10 (SSLC)', 'Maths, science, English', '6 – 8 PM'], ['PUC I', 'Physics, chemistry, maths', '6.30 – 8.30 AM'], ['PUC II', 'Physics, chemistry, maths, biology', '6 – 8.30 AM']] },
      { type: 'features', title: 'How we teach', items: [['20 students a batch', 'So nobody sits at the back unnoticed.'], ['A test every Saturday', 'Marks go to parents the same evening.'], ['Doubt hour', 'Stay back after class, no extra fee.']] },
    ],
    hours: [['Mon – Sat', '6 AM – 8.30 PM'], ['Office', '10 AM – 6 PM']],
  },
  {
    kind: 'properties',
    category: 'properties',
    label: 'Properties',
    labelKn: 'ಆಸ್ತಿ',
    name: 'Namma Mane Properties',
    kn: 'ನಮ್ಮ ಮನೆ',
    photo: 'house',
    hero: 'full',
    headline: 'Find the site. Then build the house.',
    intro: 'Sites, houses and rentals in and around Tumakuru, with papers you can check first.',
    action: 'Ask about a property',
    includes: ['Listings with size and price', 'Site visit requests', 'Loan and document checklist'],
    blocks: [
      { type: 'table', title: 'Now available', head: ['Property', 'Size', 'Price'], rows: [['Corner site, east facing', '30 × 40 ft', '₹32 lakh'], ['Two-bedroom house', '1,100 sq ft', '₹58 lakh'], ['Three-bedroom house', '1,650 sq ft', '₹85 lakh'], ['Shop for rent, main road', '300 sq ft', '₹14,000 a month']] },
      { type: 'features', title: 'Before you pay', items: [['See the papers', 'Khata, tax receipts and encumbrance certificate.'], ['Visit the site', 'We’ll meet you there, weekends included.'], ['Talk to your bank', 'A checklist of what the loan officer will ask for.']] },
    ],
    hours: [['Every day', '9.30 AM – 7 PM']],
  },
  {
    kind: 'salon',
    category: 'beauty',
    label: 'Salons',
    labelKn: 'ಸಲೂನ್‌ಗಳು',
    name: 'Sampige Salon',
    kn: 'ಸಂಪಿಗೆ ಸಲೂನ್',
    photo: 'salon',
    hero: 'split',
    headline: 'Walk in tired. Walk out ready.',
    intro: 'Hair, skin and bridal make-up, by appointment or walk-in.',
    action: 'Book a slot',
    includes: ['Price list', 'Slot booking on WhatsApp', 'Bridal packages'],
    blocks: [
      {
        type: 'prices',
        title: 'Price list',
        groups: [
          { name: 'Hair', items: [['Haircut', 'Wash included', '₹250'], ['Hair colour', 'Shoulder length', '₹1,200'], ['Oil massage', '30 minutes', '₹300']] },
          { name: 'Skin and bridal', items: [['Clean-up', '30 minutes', '₹400'], ['Facial', '60 minutes', '₹900'], ['Bridal make-up', 'With trial', '₹8,000']] },
        ],
      },
      { type: 'features', title: 'Good to know', items: [['Weekends fill up', 'Book by Thursday for a Saturday slot.'], ['Home visits', 'For bridal parties of three or more.']] },
    ],
    hours: [['Tue – Sun', '9.30 AM – 8 PM'], ['Monday', 'Closed']],
  },
];
