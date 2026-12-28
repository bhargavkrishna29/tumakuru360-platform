// ─────────────────────────────────────────────────────────────
//  YOUR CONTACT DETAILS: edit this file, then rebuild.
// ─────────────────────────────────────────────────────────────
export const site = {
  url: 'https://tumakuru360.in',
  domain: 'tumakuru360.in',
  name: 'Tumakuru360',

  // Shown only if the "Host your business" form can't be sent.
  email: 'hello@tumakuru360.in',

  // Optional WhatsApp number with country code, digits only: '919812345678'.
  // When filled in, the WhatsApp buttons open a chat with it.
  whatsapp: '',

  // true while prices, the About text and the WhatsApp number still need the owner's OK. Shows "Draft" labels.
  draft: true,

  company: 'Bhargav Engineering',
  companyUrl: 'https://www.bhargavengineering.com/',
};

export const whatsappHref = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
