import { site } from '../data/site';

export const formatDate = (d: Date) =>
	d.toLocaleDateString('en-US', {
		dateStyle: 'long',
		timeZone: site.timeZone,
	});

// ISO string for the <time datetime> attribute.
export const iso = (d: Date) => d.toISOString();
