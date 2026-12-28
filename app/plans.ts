// The offer on the home page.
export const freeMonths = 3;

export const plans = [
  {
    en: 'A page on Tumakuru360', kn: 'ತುಮಕೂರು360 ನಲ್ಲಿ ಒಂದು ಪುಟ',
    offerEn: `Free for ${freeMonths} months`, offerKn: `${freeMonths} ತಿಂಗಳು ಉಚಿತ`,
    thenEn: 'Then ₹299 a month or ₹2,999 a year, only if you want to keep it.', thenKn: 'ಮುಂದುವರಿಸಲು ಇಷ್ಟವಿದ್ದರೆ ಮಾತ್ರ, ನಂತರ ತಿಂಗಳಿಗೆ ₹299 ಅಥವಾ ವರ್ಷಕ್ಕೆ ₹2,999.',
    items: [
      { en: 'Your own link to share', kn: 'ಹಂಚಿಕೊಳ್ಳಲು ನಿಮ್ಮದೇ ಲಿಂಕ್' },
      { en: 'Photos, prices, timings and map', kn: 'ಚಿತ್ರ, ಬೆಲೆ, ಸಮಯ ಮತ್ತು ನಕ್ಷೆ' },
      { en: 'Call and WhatsApp buttons', kn: 'ಕರೆ ಮತ್ತು ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಬಟನ್' },
    ],
    buttonEn: 'Start free', buttonKn: 'ಉಚಿತವಾಗಿ ಶುರು ಮಾಡಿ',
  },
  {
    en: 'Your own website', kn: 'ನಿಮ್ಮದೇ ವೆಬ್‌ಸೈಟ್',
    offerEn: 'Free demo first', offerKn: 'ಮೊದಲು ಉಚಿತ ಡೆಮೊ',
    thenEn: 'If you like it, buy it for ₹4,999, then ₹500 a month or ₹5,000 a year.', thenKn: 'ಇಷ್ಟವಾದರೆ ₹4,999 ಕ್ಕೆ ಖರೀದಿಸಿ, ನಂತರ ತಿಂಗಳಿಗೆ ₹500 ಅಥವಾ ವರ್ಷಕ್ಕೆ ₹5,000.',
    items: [
      { en: 'Your own address, such as yourshop.in', kn: 'ನಿಮ್ಮದೇ ವಿಳಾಸ, ಉದಾ: yourshop.in' },
      { en: 'Up to 5 pages, in English and Kannada', kn: '5 ಪುಟಗಳವರೆಗೆ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ' },
      { en: 'Tumakuru360 page included', kn: 'ತುಮಕೂರು360 ಪುಟವೂ ಸೇರಿದೆ' },
    ],
    buttonEn: 'Get a free demo', buttonKn: 'ಉಚಿತ ಡೆಮೊ ಪಡೆಯಿರಿ',
  },
];

/** Included with both plans. `more` opens from the "i" button: keep any extra cost mentioned in `text` too. */
export const managed = [
  {
    en: 'We run it for you', kn: 'ನಿರ್ವಹಣೆ ನಮ್ಮದು',
    textEn: 'Hosting, updates and 2 changes a month are included.', textKn: 'ಹೋಸ್ಟಿಂಗ್, ಅಪ್‌ಡೇಟ್ ಮತ್ತು ತಿಂಗಳಿಗೆ 2 ಬದಲಾವಣೆಗಳು ಸೇರಿವೆ.',
    moreEn: 'A change can be new photos, prices, timings or text. New pages or a new design cost extra, and we tell you the price before we start.',
    moreKn: 'ಹೊಸ ಚಿತ್ರಗಳು, ಬೆಲೆ, ಸಮಯ ಅಥವಾ ಬರಹವನ್ನು ಬದಲಾಯಿಸಿಕೊಡುತ್ತೇವೆ. ಹೊಸ ಪುಟ ಅಥವಾ ಹೊಸ ವಿನ್ಯಾಸಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕವಿದೆ. ಕೆಲಸ ಶುರು ಮಾಡುವ ಮೊದಲೇ ಬೆಲೆ ತಿಳಿಸುತ್ತೇವೆ.',
  },
  {
    en: 'Online payments', kn: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ',
    textEn: 'We add your UPI QR code for free. Card payments are optional and cost extra.', textKn: 'ನಿಮ್ಮ UPI QR ಕೋಡ್ ಅನ್ನು ಉಚಿತವಾಗಿ ಸೇರಿಸುತ್ತೇವೆ. ಕಾರ್ಡ್ ಪಾವತಿ ಬೇಕಿದ್ದರೆ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕವಿದೆ.',
    moreEn: 'To take cards, your website needs a payment gateway. We set it up for you and tell you the price before we start. The gateway company’s own fee is separate.',
    moreKn: 'ಕಾರ್ಡ್ ಪಾವತಿಗೆ ಪೇಮೆಂಟ್ ಗೇಟ್‌ವೇ ಬೇಕು. ಅದನ್ನು ನಾವೇ ಅಳವಡಿಸುತ್ತೇವೆ ಮತ್ತು ಬೆಲೆಯನ್ನು ಮೊದಲೇ ತಿಳಿಸುತ್ತೇವೆ. ಗೇಟ್‌ವೇ ಕಂಪನಿಯ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕ.',
  },
  { en: 'Support all through', kn: 'ಸದಾ ಬೆಂಬಲ', textEn: 'Call or message us whenever something needs fixing.', textKn: 'ಏನಾದರೂ ಸರಿಪಡಿಸಬೇಕಿದ್ದರೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಸಂಪರ್ಕಿಸಿ.' },
];
