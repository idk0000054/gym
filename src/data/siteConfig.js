/**
 * Central configuration for YOUR GYM.
 * Update brand details, contact numbers, social links, and sample metrics here.
 */
export const siteConfig = {
  brandName: 'YOUR GYM',
  brandSubtitle: 'Strength & Movement Studio',
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Membership Plans', href: '#plans' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Transformations', href: '#transformations' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'YOUR FITNESS JOURNEY STARTS HERE',
    heading: 'STRONGER EVERY DAY. BETTER EVERY VERSION OF YOU.',
    subheading:
      'Build strength, improve your fitness and achieve your goals with the right guidance and environment.',
    primaryCta: 'Explore Memberships',
    secondaryCta: 'Book a Free Trial',
    image: '/images/hero-gym.jpg',
    imageAlt:
      'Sunlit minimalist interior of YOUR GYM with squat racks, natural wood flooring, and indoor plants',
  },
  trustNote: 'Sample placeholder figures — update in siteConfig.js once verified.',
  trustIndicators: [
    {
      id: 'members',
      value: '350+',
      label: 'Active Members',
      sublabel: 'Sample figure',
    },
    {
      id: 'experience',
      value: '8+ Yrs',
      label: 'Trainer Experience',
      sublabel: 'Sample figure',
    },
    {
      id: 'rating',
      value: '4.9 / 5',
      label: 'Member Rating',
      sublabel: 'Sample figure',
    },
  ],
  about: {
    heading: 'More Than Just a Gym.',
    lead: 'A calm, thoughtfully structured space built for real life — whether it is your first week lifting weights or your fifth year of consistent training.',
    image: '/images/about-gym.jpg',
    imageAlt: 'Members training comfortably together in a bright, welcoming studio floor',
    pillars: [
      {
        title: 'Our Mission',
        body: 'Make strength training and daily movement approachable, sustainable, and welcoming for people of every age and starting point.',
      },
      {
        title: 'Training Philosophy',
        body: 'Progress comes from sound technique, steady progression, and realistic habits — never intimidation or short-term extremes.',
      },
      {
        title: 'Beginner-Friendly Onboarding',
        body: 'Every new member receives guided floor orientation so you always know how equipment works and what to focus on first.',
      },
      {
        title: 'Environment & Commitment',
        body: 'Clean, bright zones, uncrowded training lanes, and coaches who check in on your form and long-term consistency.',
      },
    ],
  },
  contact: {
    isPlaceholder: true,
    addressLine1: '[Your Gym Street Address, Building / Floor]',
    addressLine2: '[Neighbourhood, City, PIN Code]',
    displayPhone: '+91 00000 00000 (Placeholder)',
    // Digits only with country code for wa.me links (e.g. '919876543210')
    whatsappNumber: '910000000000',
    whatsappDefaultMessage:
      'Hi YOUR GYM team, I would like to know more about memberships and booking a free trial.',
    hours: [
      { days: 'Monday – Saturday', time: '06:00 AM – 10:00 PM (Sample)' },
      { days: 'Sunday', time: '07:00 AM – 01:00 PM (Sample)' },
    ],
    instagramHandle: '@yourgym.official',
    instagramUrl: 'https://instagram.com/',
    googleMapsUrl: 'https://maps.google.com/',
    googleReviewsUrl: 'https://maps.google.com/',
  },
  payment: {
    gatewayName: 'Razorpay',
    currencySymbol: '₹',
    // Keep false until backend order creation & webhook signature verification exist
    livePaymentsEnabled: false,
  },
  footer: {
    intro:
      'A welcoming, beginner-friendly strength and conditioning studio focused on steady, lifelong fitness.',
    copyrightYear: '2026',
  },
};

/**
 * Generates a configurable WhatsApp deep link for the configured gym number.
 */
export function getWhatsAppUrl(customMessage) {
  const cleanNumber = String(siteConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  const message = customMessage || siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
