/**
 * All site copy and content lives here.
 *
 * This is the only file you need to edit to update the site — no code changes,
 * no backend, no admin panel. Change a value, rebuild, redeploy.
 */

export const site = {
  name: 'Jaiden Sy',
  role: 'Web Developer',
  // TODO: confirm this is the address you want prospects using.
  email: 'jaidensy07@gmail.com',
  // TODO: add a phone number if you're comfortable putting one on a public page,
  // then set `showPhone` to true. Local business owners call more than they email.
  phone: '',
  showPhone: false,
  // TODO: set your service area. Local specificity is a trust signal.
  location: '',
  github: 'https://github.com/JaidenSy',
  linkedin: '',
  domain: 'jaidensy.com',
};

export const hero = {
  headline: 'Websites for local businesses.',
  subhead:
    'I build fast, simple websites for shops, restaurants, and service businesses — the kind that load in a second on a phone, show your hours and menu, and make it easy for customers to order or get in touch.',
  primaryCta: 'Get a quote',
  secondaryCta: 'See how it works',
};

export const services = [
  {
    title: 'One-page business site',
    description:
      'Hours, menu, photos, location, and a click-to-call button. Everything a customer needs on their phone in under five seconds. Most small shops need nothing more than this.',
  },
  {
    title: 'Online ordering & inquiries',
    description:
      'Take catering and pickup orders through your own site instead of paying 15–30% to a delivery app on every ticket. Inquiries land in your inbox, not a third-party dashboard.',
  },
  {
    title: 'Ongoing updates',
    description:
      'Holiday hours, a new menu item, seasonal photos. Send me a text and it goes live the same day — or I can set it up so you can change it yourself.',
  },
];

export const process = [
  {
    step: '01',
    title: 'We talk',
    description:
      'Twenty minutes, in person or on the phone. I want to know which orders you wish you had more of — that tells me what the site needs to do.',
  },
  {
    step: '02',
    title: 'I build it',
    description:
      'You see a working version before you pay anything beyond the deposit. If it is not right, we change it.',
  },
  {
    step: '03',
    title: 'You own it',
    description:
      'The domain is registered in your name and the site is yours. No subscription that holds your business hostage.',
  },
];

/**
 * Real work only. An empty section is better than a fake one — if this array is
 * empty the whole section is hidden automatically.
 *
 * TODO: add real client work here as you land it. For local-business prospects,
 * one nearby shop beats five side projects. Include a result if you have one
 * ("catering inquiries went from 2 a month to 9").
 *
 * Shape:
 * {
 *   title: 'Shop name',
 *   type: 'Bakery · Long Beach',
 *   description: 'What you built and what it did for them.',
 *   image: '/images/shop.jpg',   // optional
 *   liveLink: 'https://...',     // optional
 *   repoLink: 'https://...',     // optional — usually omit for client work
 * }
 */
export const work: {
  title: string;
  type: string;
  description: string;
  image?: string;
  liveLink?: string;
  repoLink?: string;
}[] = [];

export const about = {
  heading: 'Who you would be working with',
  // TODO: replace /images/Github-Universe-Profile.png with a plain headshot.
  // The current image is a GitHub conference avatar — it reads as "developer
  // hobbyist" to a business owner rather than "person I am hiring."
  photo: '/images/Github-Universe-Profile.png',
  photoAlt: 'Jaiden Sy',
  body: [
    "I'm Jaiden. I build websites for small businesses — the kind of places where the owner is behind the counter and does not have time to deal with a web agency.",
    'I work directly with you. There is no account manager, no ticketing system, and no jargon. You tell me what you need, I build it, and you can reach me when something needs to change.',
  ],
};

export const contact = {
  heading: 'Let’s talk about your site',
  body:
    'Tell me what your business is and what you want the site to do. I’ll reply with a straight answer on price and timeline — usually the same day.',
};
