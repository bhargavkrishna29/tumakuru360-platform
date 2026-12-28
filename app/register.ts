import { categories } from './categories';

// The form is sent to our company website, which emails it to us and keeps a copy.
export const registerUrl = 'https://www.bhargavengineering.com/api/register-business';

/** Chosen when none of the categories fit. The person then writes what they are looking for. */
export const OTHER = 'other';

export const emptyForm = { businessName: '', category: '', otherCategory: '', ownerName: '', phone: '', email: '', about: '', website: '' };
export type Form = typeof emptyForm;
export type Field = Exclude<keyof Form, 'website'>;

/** The fields that need fixing. Same rules as lib/businesses.ts on the company website, which checks again. */
export function checkForm(form: Form): Set<Field> {
  const text = (key: Field) => form[key].trim();
  const line = (key: Field) => text(key).replace(/\s+/g, ' ');
  const phoneText = text('phone');
  let phone = phoneText.replace(/[\s().-]/g, '');
  if (/^0?[1-9]\d{9}$/.test(phone)) phone = `+91${phone.slice(-10)}`;
  else if (/^91\d{10}$/.test(phone)) phone = `+${phone}`;
  const category = text('category');
  const value = {
    businessName: line('businessName'),
    category,
    otherCategory: category === OTHER ? line('otherCategory') : '',
    ownerName: line('ownerName'),
    about: text('about').slice(0, 1000),
    email: text('email').toLowerCase(),
    phone,
  };

  const hasLetter = (s: string) => /\p{L}/u.test(s);
  const words = (s: string) => s.length >= 2 && s.length <= 80 && hasLetter(s);
  const errors = new Set<Field>();
  if (!words(value.businessName)) errors.add('businessName');
  if (category !== OTHER && !categories.some((c) => c.slug === category)) errors.add('category');
  if (category === OTHER && !words(value.otherCategory)) errors.add('otherCategory');
  if (!words(value.ownerName) || /\d/.test(value.ownerName)) errors.add('ownerName');
  if (value.email && (value.email.length > 120 || !/^[^\s@,;<>()"]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(value.email) || /^\.|\.\.|\.@/.test(value.email))) errors.add('email');
  // Indian numbers have 10 digits after +91. Other countries differ.
  if (!/^\+(91[1-9]\d{9}|(?!91)[1-9]\d{8,13})$/.test(phone) || /(\d)\1{8}/.test(phone)) errors.add('phone');
  if (value.about && !hasLetter(value.about)) errors.add('about');
  return errors;
}
