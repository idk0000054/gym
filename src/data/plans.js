/**
 * Editable membership plans and comparison matrix.
 * Prices are sample placeholders and can be adjusted per gym pricing.
 */
export const membershipPlans = [
  {
    id: 'basic',
    name: 'Basic',
    badge: 'Getting Started',
    price: 999,
    currency: '₹',
    duration: 'per month',
    billingNote: 'Sample monthly rate · Editable',
    summary: 'Ideal for self-guided cardio, strength, and consistent weekly routines.',
    featured: false,
    facilities: [
      'Full Gym Floor & Free Weights Access',
      'Cardio Zone (Treadmills, Bikes, Rowers)',
      'Clean Changing Rooms & Day Lockers',
      'Initial Equipment Orientation',
    ],
    benefits: [
      'Flexible morning & afternoon floor access',
      'Drinking water & basic workout tracking sheet',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    badge: 'Most Popular',
    price: 1499,
    currency: '₹',
    duration: 'per month',
    billingNote: 'Sample monthly rate · Editable',
    summary: 'Balanced coaching support and full access for steady strength & weight goals.',
    featured: true,
    facilities: [
      'Everything in Basic Plan',
      'Strength & Functional Turf Zone Access',
      'All-Day Open Hours Entry',
      'Monthly Body Composition & Progress Check',
    ],
    benefits: [
      'Customized 4-week beginner or intermediate workout plan',
      '2 guided trainer form check-ins per month',
      'Priority slot booking for peak hours',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    badge: 'Guided Progress',
    price: 2499,
    currency: '₹',
    duration: 'per month',
    billingNote: 'Sample monthly rate · Editable',
    summary: 'Hands-on trainer accountability, structured programming, and recovery perks.',
    featured: false,
    facilities: [
      'Everything in Standard Plan',
      'Dedicated Personal Training Kickstart Sessions',
      'Functional Conditioning & Mobility Area',
      'Priority Locker & Towel Service',
    ],
    benefits: [
      'Weekly 1-on-1 coach progress review',
      'General nutrition & habit guidance framework',
      '2 complimentary guest passes every month',
    ],
  },
];

export const comparisonFeatures = [
  {
    feature: 'Strength & Free Weight Floor',
    basic: true,
    standard: true,
    premium: true,
  },
  {
    feature: 'Cardio Zone & Equipment',
    basic: true,
    standard: true,
    premium: true,
  },
  {
    feature: 'Functional Turf & Mobility Zone',
    basic: false,
    standard: true,
    premium: true,
  },
  {
    feature: 'Changing Rooms & Day Lockers',
    basic: true,
    standard: true,
    premium: true,
  },
  {
    feature: 'Customized Workout Plan',
    basic: false,
    standard: true,
    premium: true,
  },
  {
    feature: 'Trainer Form Check-ins',
    basic: 'Orientation only',
    standard: '2× / month',
    premium: 'Weekly 1-on-1',
  },
  {
    feature: 'Monthly Progress Assessment',
    basic: false,
    standard: true,
    premium: true,
  },
  {
    feature: 'Guest Passes',
    basic: false,
    standard: false,
    premium: '2× / month',
  },
];
