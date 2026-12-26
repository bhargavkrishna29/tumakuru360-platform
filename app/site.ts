// ─────────────────────────────────────────────────────────────
//  YOUR CONTACT DETAILS: edit this file, then rebuild.
// ─────────────────────────────────────────────────────────────
export const site = {
  url: 'https://tumakuru360.in',
  name: 'Tumakuru360',

  // WhatsApp number with country code, digits only. Example: '919812345678'.
  // While this is empty, every "WhatsApp" button points to companyUrl instead
  // and the enquiry form is hidden, so visitors never meet a dead button.
  whatsapp: '',

  // Shown as a "Call" button when filled in. Example: '+91 98123 45678'.
  phone: '',

  company: 'Bhargav Engineering',
  companyUrl: 'https://www.bhargavengineering.com/',
};

export const hasWhatsApp = /^\d{10,15}$/.test(site.whatsapp);

/** Link used by every "get this website" button. */
export function enquiryHref(message: string): string {
  return hasWhatsApp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : site.companyUrl;
}
