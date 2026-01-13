export const siteName = 'Tafheem-E-Quran';

export const courses = [
  {
    title: 'Qaida',
    weekly: '$12',
    monthly: '$50',
    rating: '4.8 (111)',
    image: '/images/pexels-tayebmezahdia-318451.jpg',
  },
  {
    title: 'Quran Reading & Learning',
    weekly: '$12',
    monthly: '$50',
    rating: '4.9 (134)',
    image: '/images/pexels-a-darmel-8164431.jpg',
  },
  {
    title: 'Tajweed-ul-Quran',
    weekly: '$12',
    monthly: '$50',
    rating: '4.9 (121)',
    image: '/images/pexels-rdne-7249191.jpg',
  },
  {
    title: 'Revision',
    weekly: '$12',
    monthly: '$50',
    rating: '4.7 (88)',
    image: '/images/pexels-zeynep-sude-emek-193601188-20785857.jpg',
  },
  {
    title: 'Tafseer-ul-Quran',
    weekly: '$15',
    monthly: '$60',
    rating: '5.0 (97)',
    image: '/images/istockphoto-1148787122-612x612.jpg',
  },
  {
    title: 'Islamic Studies',
    weekly: '$12',
    monthly: '$50',
    rating: '4.8 (109)',
    image: '/images/istockphoto-1147281423-612x612.jpg',
  },
];

export const stats = [
  { label: 'Students', value: '6K+' },
  { label: 'Madaris', value: '80+' },
  { label: 'Hafiz', value: '30+' },
];

export const whatsappNumber = '923164534306';
export const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  'Assalamualaikum, I want to register for Tafheem-E-Quran. Please share details.',
)}`;

const baseUrl = process.env.PUBLIC_URL;

export const backgrounds = {
  hero: {
    backgroundImage: `linear-gradient(120deg, rgba(15, 81, 50, 0.8), rgba(15, 81, 50, 0.5)), url(${baseUrl}/images/pexels-rdne-7249191.jpg)`,
  },
  cta: {
    backgroundImage: `linear-gradient(135deg, rgba(12, 96, 56, 0.35), rgba(197, 165, 18, 0.25)), url(${baseUrl}/images/abdullah-arif-Dxi6KbpvUgA-unsplash.jpg)`,
  },
  about: {
    backgroundImage: `linear-gradient(135deg, rgba(197, 165, 18, 0.35), rgba(12, 96, 56, 0.4)), url(${baseUrl}/images/19120462-a-young-muslim-boy-reading-the-holy-quran.jpg)`,
  },
  mission: {
    backgroundImage: `linear-gradient(135deg, rgba(15, 81, 50, 0.4), rgba(112, 140, 110, 0.35)), url(${baseUrl}/images/istockphoto-1576429545-612x612.jpg)`,
  },
  coursesHero: {
    backgroundImage: `linear-gradient(135deg, rgba(12, 96, 56, 0.82), rgba(15, 81, 50, 0.65)), url(${baseUrl}/images/pexels-a-darmel-8164431.jpg)`,
  },
  aboutHero: {
    backgroundImage: `linear-gradient(135deg, rgba(197, 165, 18, 0.78), rgba(12, 96, 56, 0.72)), url(${baseUrl}/images/19120462-a-young-muslim-boy-reading-the-holy-quran.jpg)`,
  },
  contactHero: {
    backgroundImage: `linear-gradient(135deg, rgba(15, 81, 50, 0.85), rgba(12, 96, 56, 0.65)), url(${baseUrl}/images/abdullah-arif-Dxi6KbpvUgA-unsplash.jpg)`,
  },
};
