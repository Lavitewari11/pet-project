/** App-wide constants for PawFinder */

export const APP_NAME = 'PawFinder';

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/pets', label: 'Pets' },
  { path: '/about', label: 'About' },
  { path: '/success-stories', label: 'Success Stories' },
  { path: '/contact', label: 'Contact' },
];

export const FILTER_OPTIONS = [
  { id: 'all', label: 'All Pets' },
  { id: 'dog', label: 'Dog' },
  { id: 'cat', label: 'Cat' },
  { id: 'bird', label: 'Bird' },
  { id: 'puppy', label: 'Puppy' },
  { id: 'adult', label: 'Adult' },
];

export const STORAGE_KEYS = {
  THEME: 'pawfinder-theme',
  FAVORITES: 'pawfinder-favorites',
};

export const SOCIAL_LINKS = [
  { icon: 'bi-facebook', url: 'https://facebook.com', label: 'Facebook' },
  { icon: 'bi-instagram', url: 'https://instagram.com', label: 'Instagram' },
  { icon: 'bi-twitter-x', url: 'https://twitter.com', label: 'Twitter' },
  { icon: 'bi-youtube', url: 'https://youtube.com', label: 'YouTube' },
];

export const STATS = [
  { label: 'Pets Adopted', value: 2847, suffix: '+' },
  { label: 'Partner Shelters', value: 42, suffix: '' },
  { label: 'Happy Families', value: 3100, suffix: '+' },
  { label: 'Years of Service', value: 12, suffix: '' },
];
