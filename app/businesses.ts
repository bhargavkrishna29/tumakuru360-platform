import type { PhotoId } from './photos';

export type Block =
  | { type: 'prices'; title: string; note?: string; groups: { name: string; items: [name: string, detail: string, price: string][] }[] }
  | { type: 'facts'; items: [value: string, label: string][] }
  | { type: 'table'; title: string; head: string[]; rows: string[][] }
  | { type: 'features'; title: string; items: [title: string, text: string][] }
  | { type: 'fleet'; title: string; note: string; items: { photo: PhotoId; name: string; detail: string; withDriver: string; selfDrive: string }[] }
  | { type: 'photo'; photo: PhotoId; title: string; text: string };

export type Business = {
  /** Web address: tumakuru360.in/<category>/<slug>/ */
  category: string;
  slug: string;
  /** true = made up, for showing what a page looks like. Marked "Sample" and hidden from Google. Remove it for a real business. */
  sample?: true;
  /** Colours and lettering: a .theme-<name> block in globals.css. */
  theme: string;
  name: string;
  kn: string;
  photo: PhotoId;
  hero: 'full' | 'split' | 'poster';
  headline: string;
  intro: string;
  /** Text on the main button. */
  action: string;
  blocks: Block[];
  hours: [string, string][];
  address: string;
  /** Real businesses: at least one of these. The main button uses WhatsApp first, then phone. */
  whatsapp?: string;
  phone?: string;
};

const all: Business[] = [
  {
    category: 'restaurants',
    slug: 'ruchi-restaurant',
    sample: true,
    theme: 'restaurant',
    name: 'Ruchi Restaurant',
    kn: 'ರುಚಿ ರೆಸ್ಟೋರೆಂಟ್',
    photo: 'dosa',
    hero: 'full',
    headline: 'Crisp dosas, from the first bell to the last bus.',
    intro: 'South Indian vegetarian tiffin and full meals, cooked fresh through the day.',
    action: 'Order on WhatsApp',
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
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'marriage-halls',
    slug: 'sri-lakshmi-convention-hall',
    sample: true,
    theme: 'marriage-hall',
    name: 'Sri Lakshmi Convention Hall',
    kn: 'ಶ್ರೀ ಲಕ್ಷ್ಮಿ ಕಲ್ಯಾಣ ಮಂಟಪ',
    photo: 'mandap',
    hero: 'poster',
    headline: 'Two families, one roof, room for everyone.',
    intro: 'A wedding hall with a separate dining floor, guest rooms and parking.',
    action: 'Check your date',
    blocks: [
      { type: 'facts', items: [['500', 'guests in the main hall'], ['200', 'at each dining sitting'], ['8', 'rooms for both families'], ['100', 'car parking spaces']] },
      { type: 'features', title: 'What the day includes', items: [['Stage and mandap', 'Bring your decorator, or ask for ours.'], ['Kitchen', 'Full kitchen and store room for your caterer.'], ['Power backup', 'Generator for the hall, lift and dining floor.'], ['Bride and groom rooms', 'Attached bathrooms and mirrors, next to the stage.']] },
      { type: 'table', title: 'Ways to book', head: ['Booking', 'Timing', 'Suits'], rows: [['Full wedding', '4 PM to 4 PM next day', 'Reception and muhurtha'], ['One day', '6 AM to 6 PM', 'Muhurtha only'], ['Evening', '4 PM to 11 PM', 'Receptions, engagements']] },
    ],
    hours: [['Visits', 'Every day, 10 AM – 7 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'clinics',
    slug: 'sri-health-clinic',
    sample: true,
    theme: 'clinic',
    name: 'Sri Health Clinic',
    kn: 'ಶ್ರೀ ಹೆಲ್ತ್ ಕ್ಲಿನಿಕ್',
    photo: 'clinic',
    hero: 'split',
    headline: 'See a doctor without the long wait.',
    intro: 'A family clinic for everyday illness, children’s health and regular check-ups.',
    action: 'Ask for an appointment',
    blocks: [
      { type: 'features', title: 'What we treat', items: [['General consultation', 'Fever, infections, aches and follow-up visits.'], ['Child health', 'Growth checks and common childhood illness.'], ['Diabetes and BP', 'Regular monitoring and medicine review.'], ['Health check-ups', 'Basic tests, with the report explained to you.']] },
      { type: 'table', title: 'Consulting hours', head: ['Day', 'Morning', 'Evening'], rows: [['Monday to Friday', '9 AM – 1 PM', '5 PM – 8 PM'], ['Saturday', '9 AM – 1 PM', 'Closed'], ['Sunday', 'Closed', 'Closed']] },
    ],
    hours: [['Mon – Fri', '9 AM – 1 PM, 5 – 8 PM'], ['Saturday', '9 AM – 1 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'shops',
    slug: 'kalpataru-silks',
    sample: true,
    theme: 'silks',
    name: 'Kalpataru Silks',
    kn: 'ಕಲ್ಪತರು ಸಿಲ್ಕ್ಸ್',
    photo: 'silk',
    hero: 'poster',
    headline: 'The saree she’ll keep for her daughter.',
    intro: 'Silk and cotton sarees for weddings, festivals and every day.',
    action: 'Ask about a saree',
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
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'homestays',
    slug: 'betta-mane-homestay',
    sample: true,
    theme: 'homestay',
    name: 'Betta Mane Homestay',
    kn: 'ಬೆಟ್ಟ ಮನೆ',
    photo: 'homestay',
    hero: 'full',
    headline: 'Wake up to the hills, an hour or two from Bengaluru.',
    intro: 'Three rooms, home-cooked food and an early start for the Devarayanadurga climb.',
    action: 'Check room dates',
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
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'coaching',
    slug: 'vidya-path-academy',
    sample: true,
    theme: 'coaching',
    name: 'Vidya Path Academy',
    kn: 'ವಿದ್ಯಾ ಪಥ',
    photo: 'classroom',
    hero: 'split',
    headline: 'Small batches. Every doubt answered.',
    intro: 'Tuition for classes 8 to 12 in science and maths, in Kannada and English.',
    action: 'Book a free class',
    blocks: [
      { type: 'table', title: 'Batches', head: ['Class', 'Subjects', 'Timing'], rows: [['8 and 9', 'Maths, science', '4.30 – 6 PM'], ['10 (SSLC)', 'Maths, science, English', '6 – 8 PM'], ['PUC I', 'Physics, chemistry, maths', '6.30 – 8.30 AM'], ['PUC II', 'Physics, chemistry, maths, biology', '6 – 8.30 AM']] },
      { type: 'features', title: 'How we teach', items: [['20 students a batch', 'So nobody sits at the back unnoticed.'], ['A test every Saturday', 'Marks go to parents the same evening.'], ['Doubt hour', 'Stay back after class, no extra fee.']] },
    ],
    hours: [['Mon – Sat', '6 AM – 8.30 PM'], ['Office', '10 AM – 6 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'properties',
    slug: 'namma-mane-properties',
    sample: true,
    theme: 'properties',
    name: 'Namma Mane Properties',
    kn: 'ನಮ್ಮ ಮನೆ',
    photo: 'house',
    hero: 'full',
    headline: 'Find the site. Then build the house.',
    intro: 'Sites, houses and rentals in and around Tumakuru, with papers you can check first.',
    action: 'Ask about a property',
    blocks: [
      { type: 'table', title: 'Now available', head: ['Property', 'Size', 'Price'], rows: [['Corner site, east facing', '30 × 40 ft', '₹32 lakh'], ['Two-bedroom house', '1,100 sq ft', '₹58 lakh'], ['Three-bedroom house', '1,650 sq ft', '₹85 lakh'], ['Shop for rent, main road', '300 sq ft', '₹14,000 a month']] },
      { type: 'features', title: 'Before you pay', items: [['See the papers', 'Khata, tax receipts and encumbrance certificate.'], ['Visit the site', 'We’ll meet you there, weekends included.'], ['Talk to your bank', 'A checklist of what the loan officer will ask for.']] },
    ],
    hours: [['Every day', '9.30 AM – 7 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'salons',
    slug: 'sampige-salon',
    sample: true,
    theme: 'salon',
    name: 'Sampige Salon',
    kn: 'ಸಂಪಿಗೆ ಸಲೂನ್',
    photo: 'salon',
    hero: 'split',
    headline: 'Walk in tired. Walk out ready.',
    intro: 'Hair, skin and bridal make-up, by appointment or walk-in.',
    action: 'Book a slot',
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
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'car-rentals',
    slug: 'ooru-car-rental',
    sample: true,
    theme: 'cars',
    name: 'Ooru Car Rental',
    kn: 'ಊರು ಕಾರು ಬಾಡಿಗೆ',
    photo: 'innovaroad',
    hero: 'full',
    headline: 'Your car is ready. Where to?',
    intro: 'Cars with a driver or self-drive, for airport drops, weddings, temple trips and long weekends from Tumakuru.',
    action: 'Book a car',
    blocks: [
      {
        type: 'fleet',
        title: 'Choose your car',
        note: 'Prices for one day. Driver trips include 250 km; fuel is extra on self-drive.',
        items: [
          { photo: 'dzire', name: 'Swift Dzire', detail: '4 seats · 2 bags', withDriver: '₹2,800', selfDrive: '₹1,800' },
          { photo: 'ertiga', name: 'Ertiga', detail: '6 seats · 3 bags', withDriver: '₹3,600', selfDrive: '₹2,400' },
          { photo: 'innova', name: 'Innova Crysta', detail: '7 seats · 4 bags', withDriver: '₹4,800', selfDrive: '₹3,800' },
          { photo: 'thar', name: 'Thar', detail: '4 seats · hill roads', withDriver: 'Self-drive only', selfDrive: '₹4,500' },
        ],
      },
      {
        type: 'prices',
        title: 'Popular trips',
        note: 'Sedan with driver, tolls extra',
        groups: [
          { name: 'Drops', items: [['Bengaluru airport', 'One way, any hour', '₹3,000'], ['Bengaluru city', 'One way', '₹2,400'], ['Tumakuru railway station', 'Within the city', '₹400']] },
          { name: 'Day trips', items: [['Devarayanadurga and Namada Chilume', 'Half day', '₹1,600'], ['Shivagange', 'Half day', '₹1,900'], ['Madhugiri Fort', 'Full day', '₹2,800']] },
        ],
      },
      { type: 'features', title: 'Before you drive', items: [['Self-drive papers', 'Driving licence, Aadhaar and a refundable deposit.'], ['Wedding cars', 'Decorated cars and guest pick-ups on the same booking.'], ['Price agreed first', 'You get the full fare before the trip starts.'], ['Help on the road', 'Call us if the car stops. We’ll send another.']] },
    ],
    hours: [['Bookings', 'Every day, 6 AM – 10 PM'], ['Pick-ups', 'Any hour, booked ahead']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'car-rentals',
    slug: 'daari-self-drive',
    sample: true,
    theme: 'properties',
    name: 'Daari Self Drive',
    kn: 'ದಾರಿ ಸೆಲ್ಫ್ ಡ್ರೈವ್',
    photo: 'thar',
    hero: 'split',
    headline: 'Take the keys. Take the hill road.',
    intro: 'Self-drive cars by the day or the weekend, picked up in Tumakuru.',
    action: 'Check a car',
    blocks: [
      { type: 'table', title: 'Self-drive rates', head: ['Car', 'One day', 'Weekend'], rows: [['Thar', '₹4,500', '₹8,500'], ['Ertiga', '₹2,400', '₹4,500'], ['Swift Dzire', '₹1,800', '₹3,400']] },
      { type: 'features', title: 'What to bring', items: [['Licence and Aadhaar', 'Originals, shown at pick-up.'], ['Deposit', 'Returned when the car comes back.'], ['A full tank', 'Return it with the fuel you got.']] },
    ],
    hours: [['Every day', '7 AM – 9 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'construction',
    slug: 'kallu-mane-builders',
    sample: true,
    theme: 'construction',
    name: 'Kallu Mane Builders',
    kn: 'ಕಲ್ಲು ಮನೆ ಬಿಲ್ಡರ್ಸ್',
    photo: 'building',
    hero: 'split',
    headline: 'From an empty site to the house-warming.',
    intro: 'House construction, extra floors and compound walls, with one person answerable for the whole job.',
    action: 'Ask for an estimate',
    blocks: [
      { type: 'table', title: 'Building packages', head: ['Package', 'Per sq ft', 'Includes'], rows: [['Basic', '₹1,850', 'Structure, plaster, basic tiles'], ['Standard', '₹2,150', 'Vitrified tiles, teak main door'], ['Premium', '₹2,600', 'Granite floors, modular kitchen']] },
      { type: 'features', title: 'How the work runs', items: [['Drawing and estimate', 'A plan and written cost before you commit.'], ['Pay by stage', 'Foundation, lintel, roof, finishing.'], ['Photos every week', 'Watch the progress from wherever you work.'], ['Approvals', 'Help with plan sanction and khata papers.']] },
    ],
    hours: [['Mon – Sat', '9 AM – 6.30 PM'], ['Site visits', 'Sunday mornings']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'construction',
    slug: 'gruha-interiors',
    sample: true,
    theme: 'salon',
    name: 'Gruha Interiors',
    kn: 'ಗೃಹ ಇಂಟೀರಿಯರ್ಸ್',
    photo: 'kitchen',
    hero: 'poster',
    headline: 'A kitchen that fits how you cook.',
    intro: 'Modular kitchens, wardrobes and false ceilings, measured and made for your home.',
    action: 'Book a home visit',
    blocks: [
      { type: 'prices', title: 'Starting prices', groups: [{ name: 'Kitchen', items: [['Straight kitchen', '8 feet', 'from ₹90,000'], ['L-shaped kitchen', '10 × 8 feet', 'from ₹1,60,000']] }, { name: 'Rooms', items: [['Wardrobe', '6 × 7 feet', 'from ₹55,000'], ['False ceiling', 'Per sq ft', 'from ₹90']] }] },
      { type: 'features', title: 'What happens next', items: [['We measure', 'At your home, in about an hour.'], ['You choose', 'Finishes and handles, with samples in hand.'], ['We fit it', 'Installed and cleaned up by our own team.']] },
    ],
    hours: [['Mon – Sat', '10 AM – 7 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'restaurants',
    slug: 'ragi-mane-military-hotel',
    sample: true,
    theme: 'ragi',
    name: 'Ragi Mane Military Hotel',
    kn: 'ರಾಗಿ ಮನೆ ಮಿಲಿಟರಿ ಹೋಟೆಲ್',
    photo: 'mudde',
    hero: 'split',
    headline: 'Mudde, saaru, and a second helping.',
    intro: 'Country-style non-vegetarian meals, ground and cooked the slow way.',
    action: 'Order a parcel',
    blocks: [
      { type: 'prices', title: 'On the stove', groups: [{ name: 'Meals', items: [['Mudde and mutton saaru', 'One mudde, rice, egg', '₹220'], ['Mudde and naati koli saaru', 'Country chicken', '₹240'], ['Bassaru meals', 'Vegetarian', '₹120']] }, { name: 'Sides', items: [['Mutton chops', 'Pepper masala', '₹190'], ['Kaima unde', 'Four pieces', '₹160'], ['Boiled egg', 'Two', '₹30']] }] },
    ],
    hours: [['Tue – Sun', '12 – 4 PM, 7 – 10.30 PM'], ['Monday', 'Closed']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'restaurants',
    slug: 'sihi-mane-sweets',
    sample: true,
    theme: 'silks',
    name: 'Sihi Mane Sweets',
    kn: 'ಸಿಹಿ ಮನೆ',
    photo: 'mysorepak',
    hero: 'poster',
    headline: 'Still warm, still dripping ghee.',
    intro: 'Mysore pak, laddu and savouries made every morning, with boxes for weddings and festivals.',
    action: 'Order a box',
    blocks: [
      { type: 'prices', title: 'By the kilo', groups: [{ name: 'Sweets', items: [['Ghee Mysore pak', 'Soft', '₹640'], ['Besan laddu', 'With cashew', '₹560'], ['Dharwad peda', 'Slow roasted', '₹600']] }, { name: 'Savouries', items: [['Kodubale', 'Crisp, spicy', '₹360'], ['Chakli', 'Butter', '₹360'], ['Mixture', 'House recipe', '₹320']] }] },
    ],
    hours: [['Every day', '8 AM – 9.30 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'marriage-halls',
    slug: 'sampige-party-hall',
    sample: true,
    theme: 'photo',
    name: 'Sampige Party Hall',
    kn: 'ಸಂಪಿಗೆ ಪಾರ್ಟಿ ಹಾಲ್',
    photo: 'stage',
    hero: 'split',
    headline: 'An evening under the lights.',
    intro: 'An air-conditioned hall with a ready stage for receptions, engagements and birthdays.',
    action: 'Check your date',
    blocks: [
      { type: 'facts', items: [['300', 'guests in the hall'], ['120', 'at each dining sitting'], ['2', 'dressing rooms'], ['60', 'car parking spaces']] },
      { type: 'features', title: 'Included', items: [['Stage and sound', 'Basic lighting and two microphones.'], ['Air conditioning', 'In the hall and the dining area.'], ['Your caterer or ours', 'Kitchen space at the back.']] },
    ],
    hours: [['Visits', 'Every day, 11 AM – 7 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'photography',
    slug: 'nenapu-studio',
    sample: true,
    theme: 'photo',
    name: 'Nenapu Studio',
    kn: 'ನೆನಪು ಸ್ಟುಡಿಯೋ',
    photo: 'camera',
    hero: 'full',
    headline: 'The day goes fast. Keep all of it.',
    intro: 'Wedding, baby and family photography, with albums printed to last.',
    action: 'Check our dates',
    blocks: [
      { type: 'table', title: 'Packages', head: ['Package', 'You get', 'Price'], rows: [['Wedding, one day', 'Two photographers, album', '₹35,000'], ['Wedding and reception', 'Photos, video, two albums', '₹65,000'], ['Pre-wedding', 'Half day, 40 edited photos', '₹15,000'], ['Baby or family', 'Two hours in the studio', '₹4,500']] },
      { type: 'features', title: 'After the day', items: [['Preview in a week', 'A private link to share with family.'], ['Album in a month', 'You approve each page first.']] },
    ],
    hours: [['Mon – Sat', '10 AM – 8 PM']],
    address: 'Sample address, Tumakuru',
  },
  {
    category: 'home-services',
    slug: 'sari-maadi-services',
    sample: true,
    theme: 'home',
    name: 'Sari Maadi Home Services',
    kn: 'ಸರಿ ಮಾಡಿ',
    photo: 'tools',
    hero: 'split',
    headline: 'Leaking, sparking or stuck? We’ll fix it.',
    intro: 'Electrical, plumbing and appliance repair at your home in Tumakuru.',
    action: 'Request a visit',
    blocks: [
      { type: 'prices', title: 'Common jobs', note: 'Labour only, parts extra', groups: [{ name: 'Electrical', items: [['Fan fitting', 'Per fan', '₹200'], ['Switchboard repair', 'Per board', '₹150'], ['Inverter connection', 'One battery', '₹600']] }, { name: 'Plumbing', items: [['Tap change', 'Per tap', '₹150'], ['Tank cleaning', 'Up to 1,000 litres', '₹700'], ['Motor repair', 'After inspection', 'from ₹500']] }] },
      { type: 'features', title: 'How it works', items: [['Send a photo', 'Show us the problem on WhatsApp.'], ['Get a time', 'We’ll confirm a visit the same day.'], ['Pay after', 'Once the work is done and tested.']] },
    ],
    hours: [['Every day', '8 AM – 8 PM']],
    address: 'Sample address, Tumakuru',
  },
];

/** A category's samples disappear as soon as it has a real business. */
export const businesses = all.filter((b) => !b.sample || !all.some((x) => !x.sample && x.category === b.category));

export const inCategory = (slug: string) => businesses.filter((b) => b.category === slug);
