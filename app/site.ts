// ─────────────────────────────────────────────────────────────
//  YOUR CONTACT DETAILS: edit this file, then rebuild.
// ─────────────────────────────────────────────────────────────
export const site = {
  url: 'https://tumakuru360.in',
  domain: 'tumakuru360.in',
  name: 'Tumakuru360',

  // Shown publicly. Businesses write here to get listed.
  // TEST ADDRESS: Mailinator inboxes can be read by anyone. Replace before going live.
  email: 'tumakuru360@mailinator.com',

  // Optional WhatsApp number with country code, digits only: '919812345678'.
  // When filled in, a WhatsApp button appears beside the email button.
  whatsapp: '',

  company: 'Bhargav Engineering',
  companyUrl: 'https://www.bhargavengineering.com/',
};

export const mailHref = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

export const whatsappHref = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

/** Ready-to-send email asking to be listed. */
export const listingMail = (category = '') =>
  mailHref(
    `List my business on ${site.name}`,
    `Hello,\n\nI want a page for my business on ${site.domain}.\n\nBusiness name:\nType of business: ${category}\nMy name:\nPhone:\nArea in Tumakuru:\n`,
  );
