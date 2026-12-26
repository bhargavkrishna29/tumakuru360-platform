import type { PhotoId } from './photos';

export type Category = {
  /** Web address: tumakuru360.in/<slug>/ */
  slug: string;
  label: string;
  kn: string;
  /** One of them, used in "Your ... here". */
  one: string;
  photo: PhotoId;
  line: string;
  lineKn: string;
};

// The order here is the order of the blocks on the home page.
export const categories: Category[] = [
  { slug: 'restaurants', label: 'Restaurants', kn: 'ಹೋಟೆಲ್‌ಗಳು', one: 'restaurant', photo: 'dosa', line: 'Tiffin, meals and bakeries', lineKn: 'ತಿಂಡಿ, ಊಟ, ಬೇಕರಿ' },
  { slug: 'marriage-halls', label: 'Marriage halls', kn: 'ಕಲ್ಯಾಣ ಮಂಟಪಗಳು', one: 'marriage hall', photo: 'mandap', line: 'Wedding halls and party spaces', lineKn: 'ಮದುವೆ ಮತ್ತು ಸಮಾರಂಭ' },
  { slug: 'construction', label: 'Construction', kn: 'ಕಟ್ಟಡ ನಿರ್ಮಾಣ', one: 'construction firm', photo: 'building', line: 'Builders, contractors, interiors', lineKn: 'ಬಿಲ್ಡರ್, ಗುತ್ತಿಗೆದಾರರು' },
  { slug: 'car-rentals', label: 'Car rentals', kn: 'ಕಾರು ಬಾಡಿಗೆ', one: 'car rental', photo: 'innova', line: 'With a driver or self-drive', lineKn: 'ಚಾಲಕರೊಂದಿಗೆ ಅಥವಾ ಸ್ವಂತ ಚಾಲನೆ' },
  { slug: 'clinics', label: 'Clinics', kn: 'ಕ್ಲಿನಿಕ್‌ಗಳು', one: 'clinic', photo: 'clinic', line: 'Doctors and health check-ups', lineKn: 'ವೈದ್ಯರು, ಆರೋಗ್ಯ ತಪಾಸಣೆ' },
  { slug: 'coaching', label: 'Coaching', kn: 'ಕೋಚಿಂಗ್', one: 'coaching centre', photo: 'classroom', line: 'Tuition and exam classes', lineKn: 'ಟ್ಯೂಷನ್, ಪರೀಕ್ಷಾ ತರಬೇತಿ' },
  { slug: 'homestays', label: 'Homestays', kn: 'ಹೋಂಸ್ಟೇಗಳು', one: 'homestay', photo: 'homestay', line: 'Rooms near the hills', lineKn: 'ಬೆಟ್ಟಗಳ ಬಳಿ ಕೊಠಡಿಗಳು' },
  { slug: 'properties', label: 'Properties', kn: 'ಆಸ್ತಿ', one: 'property business', photo: 'house', line: 'Sites, houses and rentals', lineKn: 'ಸೈಟ್, ಮನೆ, ಬಾಡಿಗೆ' },
  { slug: 'shops', label: 'Shops', kn: 'ಅಂಗಡಿಗಳು', one: 'shop', photo: 'silk', line: 'Sarees, clothing and gifts', lineKn: 'ಸೀರೆ, ಬಟ್ಟೆ, ಉಡುಗೊರೆ' },
  { slug: 'salons', label: 'Salons', kn: 'ಸಲೂನ್‌ಗಳು', one: 'salon', photo: 'salon', line: 'Hair, skin and bridal', lineKn: 'ಕೂದಲು, ಚರ್ಮ, ವಧು ಅಲಂಕಾರ' },
  { slug: 'photography', label: 'Photography', kn: 'ಫೋಟೋಗ್ರಫಿ', one: 'photo studio', photo: 'camera', line: 'Weddings, albums and video', lineKn: 'ಮದುವೆ, ಆಲ್ಬಮ್, ವಿಡಿಯೋ' },
  { slug: 'home-services', label: 'Home services', kn: 'ಮನೆ ಸೇವೆಗಳು', one: 'repair service', photo: 'tools', line: 'Electricians, plumbers, repairs', lineKn: 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಪ್ಲಂಬರ್, ರಿಪೇರಿ' },
];
