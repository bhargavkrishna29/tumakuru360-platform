import type { PhotoId } from './photos';

export type Place = {
  slug: string;
  photo: PhotoId;
  name: string;
  kn: string;
  /** One line for the home page block. */
  line: string;
  lineKn: string;
  distance: string;
  about: string[];
  goodFor: string[];
  /** Search text handed to Google Maps. */
  map: string;
};

// Facts checked against Karnataka Tourism, tumkur.nic.in and Wikipedia.
export const places: Place[] = [
  {
    slug: 'kaidala',
    photo: 'kaidala',
    name: 'Kaidala Temple',
    kn: 'ಕೈದಾಳ ಚೆನ್ನಕೇಶವ ದೇವಾಲಯ',
    line: 'The village where legend says the sculptor Jakanachari got his hand back.',
    lineKn: 'ಶಿಲ್ಪಿ ಜಕಣಾಚಾರಿಯ ಐತಿಹ್ಯದ ಊರು.',
    distance: 'About 9 km from Tumakuru',
    about: [
      'The Chennakeshava temple at Kaidala dates to around 1150, in the Hoysala period.',
      'Legend ties it to Jakanachari, who is said to have carved the deity with one hand after losing the other. His hand was restored when the work was done, and the village name remembers it: kai is Kannada for hand.',
    ],
    goodFor: ['Stone carving', 'A short trip from the city', 'Local legend'],
    map: 'Kaidala Chennakeshava Temple, Tumakuru',
  },
  {
    slug: 'kote-anjaneya',
    photo: 'koteanjaneya',
    name: 'Kote Anjaneya Temple',
    kn: 'ಕೋಟೆ ಆಂಜನೇಯ ದೇವಾಲಯ',
    line: 'A 75-foot Hanuman stands over the entrance, in the middle of the city.',
    lineKn: 'ನಗರದ ಮಧ್ಯೆ 75 ಅಡಿ ಎತ್ತರದ ಹನುಮಂತ.',
    distance: 'In Tumakuru city, about 800 m from the KSRTC bus stand',
    about: [
      'The 75-foot Hanuman at the entrance carries Rama and Lakshmana on his shoulders. The statue was inaugurated in May 2005.',
      'The temple is older than the statue. By tradition its idol is one of 732 Hanuman idols consecrated by Sri Vyasaraja, the rajaguru of the Vijayanagara empire.',
    ],
    goodFor: ['Pilgrims', 'Photos', 'A quick stop in the city'],
    map: 'Kote Anjaneya Swamy Temple, Tumakuru',
  },
  {
    slug: 'siddaganga-matha',
    photo: 'siddaganga',
    name: 'Siddaganga Matha',
    kn: 'ಸಿದ್ಧಗಂಗಾ ಮಠ',
    line: 'A matha that feeds, houses and teaches thousands of children.',
    lineKn: 'ಸಾವಿರಾರು ಮಕ್ಕಳಿಗೆ ಅನ್ನ, ಅಕ್ಷರ, ಆಶ್ರಯ ನೀಡುವ ಮಠ.',
    distance: 'About 5 km from Tumakuru',
    about: [
      'Siddaganga Matha gives free food, shelter and education to children of every religion and caste. Visitors are served meals too.',
      'For many people the matha is inseparable from Sri Shivakumara Swamiji, who led it for decades and died in 2019 at the age of 111.',
    ],
    goodFor: ['Pilgrims', 'Families', 'Learning about dasoha'],
    map: 'Siddaganga Matha, Tumakuru',
  },
  {
    slug: 'devarayanadurga',
    photo: 'devarayanadurga',
    name: 'Devarayanadurga',
    kn: 'ದೇವರಾಯನದುರ್ಗ',
    line: 'Forested hills with Narasimha temples at the foot and the summit.',
    lineKn: 'ಕಾಡಿನ ನಡುವಿನ ಬೆಟ್ಟ, ನರಸಿಂಹ ಸ್ವಾಮಿ ದೇವಾಲಯಗಳು.',
    distance: 'About 15 km from Tumakuru',
    about: [
      'Devarayanadurga is a hill station close to the city. The road climbs through forest to a rocky summit with long views over the plains.',
      'Bhoga Narasimha is worshipped at the foot of the hill and Yoga Narasimha near the top, so a visit is as much a pilgrimage as a morning walk.',
    ],
    goodFor: ['Sunrise and sunset views', 'Short treks', 'Temple visits'],
    map: 'Devarayanadurga, Karnataka',
  },
  {
    slug: 'madhugiri-fort',
    photo: 'madhugiri',
    name: 'Madhugiri Fort',
    kn: 'ಮಧುಗಿರಿ ಕೋಟೆ',
    line: 'A fort built up the face of one enormous rock.',
    lineKn: 'ಒಂದೇ ಬೃಹತ್ ಬಂಡೆಯ ಮೇಲೆ ಕಟ್ಟಿದ ಕೋಟೆ.',
    distance: 'About 43 km from Tumakuru',
    about: [
      'Madhugiri is a single hill, often described as the second-largest monolith in Asia, with fort walls and gateways running up its slope.',
      'The climb is steep, and the upper part is bare rock. Start early, carry water and avoid it in the rain.',
    ],
    goodFor: ['Serious climbers', 'Fort history', 'Photography'],
    map: 'Madhugiri Fort, Karnataka',
  },
  {
    slug: 'shivagange',
    photo: 'shivagange',
    name: 'Shivagange',
    kn: 'ಶಿವಗಂಗೆ',
    line: 'A sacred peak with cave temples and a famous climb.',
    lineKn: 'ಗುಹಾ ದೇವಾಲಯಗಳಿರುವ ಪವಿತ್ರ ಬೆಟ್ಟ.',
    distance: 'About 25 km from Tumakuru',
    about: [
      'Shivagange rises near the Bengaluru–Tumakuru highway, just across the district border. The Gavi Gangadhareshwara temple is set in a cave in the hillside.',
      'Steps and railings lead past Olakal Theertha to the top, where the rock narrows and the wind picks up.',
    ],
    goodFor: ['Half-day treks', 'Cave temples', 'Families with older children'],
    map: 'Shivagange Hill, Karnataka',
  },
  {
    slug: 'aralaguppe',
    photo: 'aralaguppe',
    name: 'Aralaguppe',
    kn: 'ಅರಳಗುಪ್ಪೆ',
    line: 'A star-shaped Hoysala temple covered in carving.',
    lineKn: 'ಕೆತ್ತನೆಗಳಿಂದ ತುಂಬಿದ ಹೊಯ್ಸಳ ದೇವಾಲಯ.',
    distance: 'About 65 km from Tumakuru',
    about: [
      'The Chennakeshava temple at Aralaguppe, in Tiptur taluk, was built around 1250 under the Hoysala king Vira Someshwara.',
      'Walk slowly around the outside, where the walls and tower are carved from base to top. The temple is a protected monument.',
    ],
    goodFor: ['Hoysala architecture', 'Photography', 'History lovers'],
    map: 'Chennakeshava Temple, Aralaguppe',
  },
  {
    slug: 'namada-chilume',
    photo: 'namada',
    name: 'Namada Chilume',
    kn: 'ನಾಮದ ಚಿಲುಮೆ',
    line: 'The spring that legend says Rama opened with an arrow.',
    lineKn: 'ಶ್ರೀರಾಮನ ಬಾಣದಿಂದ ಚಿಮ್ಮಿದ ಚಿಲುಮೆ ಎಂಬ ಐತಿಹ್ಯ.',
    distance: 'About 14 km from Tumakuru',
    about: [
      'A small natural spring flows from the rock here. The story goes that Rama needed water to mix the paste for his forehead mark, the nama, and shot an arrow into the stone.',
      'It sits in the forest below Devarayanadurga, so most people see both in one trip.',
    ],
    goodFor: ['Families', 'A quiet stop', 'Local legend'],
    map: 'Namada Chilume, Tumakuru',
  },
];
