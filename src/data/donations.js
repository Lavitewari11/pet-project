/** Donation campaigns data */

export const donationCampaigns = [
  {
    id: 1,
    title: 'Emergency Medical Fund',
    description: 'Help injured rescue animals receive urgent veterinary care.',
    goal: 15000,
    raised: 11250,
    icon: 'bi-heart-pulse',
  },
  {
    id: 2,
    title: 'Shelter Renovation',
    description: 'Upgrade kennels and create a stress-free environment for pets.',
    goal: 25000,
    raised: 18700,
    icon: 'bi-house-heart',
  },
  {
    id: 3,
    title: 'Food & Supplies Drive',
    description: 'Provide nutritious meals and essentials for 200+ animals monthly.',
    goal: 8000,
    raised: 6400,
    icon: 'bi-basket',
  },
  {
    id: 4,
    title: 'Spay & Neuter Program',
    description: 'Fund surgeries to reduce homeless pet populations sustainably.',
    goal: 12000,
    raised: 9800,
    icon: 'bi-shield-check',
  },
];

export const donationTiers = [
  { amount: 25, label: 'Treat Pack', perks: 'Feeds one pet for a week' },
  { amount: 50, label: 'Care Kit', perks: 'Vaccines for one rescue animal' },
  { amount: 100, label: 'Guardian', perks: 'Sponsors a pet for one month' },
  { amount: 250, label: 'Hero', perks: 'Full medical checkup sponsorship' },
];
