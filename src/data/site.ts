import details from './details.json';

// Contact details come from details.json, which editors change in the CMS
// under "Site details". The CMS may drop blank fields, so all are optional.
const d: Partial<Record<string, string>> = details;

export const site = {
	name: 'Little Learners After School Activity Center',
	shortName: 'Little Learners',
	tagline: 'An after school activity center where kids can learn, play and make friends.',
	email: d.email ?? '',
	phone: d.phone ?? '',
	hours: d.hours ?? '',
	address: {
		street: d.street ?? '',
		city: d.city ?? '',
		state: d.state ?? '',
		zip: d.zip ?? '',
	},
	social: [
		{ label: 'Facebook', url: d.facebook ?? '' },
		{ label: 'Instagram', url: d.instagram ?? '' },
	].filter((s) => s.url),
	// Default preview image for shared links (Facebook, text messages).
	shareImage: '/share.png',
	timeZone: 'America/New_York',
};

export const nav = [
	{ href: '/', label: 'Home' },
	{ href: '/news/', label: 'News' },
	{ href: '/menu/', label: 'Menu' },
	{ href: '/contact/', label: 'Contact' },
	{ href: '/register/', label: 'Apply' },
];
