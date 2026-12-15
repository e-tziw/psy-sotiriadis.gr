// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_URL = 'https://psy-sotiriadis.gr';
export const SITE_NAME = 'Μιχάλης Σωτηριάδης | Ψυχολόγος Θεσσαλονίκη';
export const AUTHOR_NAME = 'Μιχάλης Σωτηριάδης';

export const SITE_TITLE = 'Μιχάλης Σωτηριάδης | Ψυχολόγος Άνω Τούμπα, Θεσσαλονίκη';
export const SITE_DESCRIPTION =
	'Γραφείο ψυχολόγου στην Άνω Τούμπα, Θεσσαλονίκη. Δια ζώσης & online συνεδρίες με τον Μιχάλη Σωτηριάδη για άγχος, στρες και συμβουλευτική ενηλίκων & εφήβων.';

export const DEFAULT_OG_IMAGE_ALT =
	'Χώρος γραφείου ψυχολόγου Μιχάλη Σωτηριάδη στην Άνω Τούμπα, Θεσσαλονίκη';

export function buildPracticeSchema(imageUrl: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Psychologist',
		'@id': `${SITE_URL}/#practice`,
		name: 'Μιχάλης Σωτηριάδης - Γραφείο Ψυχολόγου',
		description: SITE_DESCRIPTION,
		url: `${SITE_URL}/`,
		image: imageUrl,
		telephone: '+306944994979',
		email: 'm.sotiriadis@outlook.com',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Θεσσαλονίκη',
			addressRegion: 'Κεντρική Μακεδονία',
			postalCode: '543 52',
			addressCountry: 'GR',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: 40.6106827,
			longitude: 22.9831056,
		},
		areaServed: [
			{ '@type': 'Place', name: 'Άνω Τούμπα, Θεσσαλονίκη' },
			{ '@type': 'City', name: 'Θεσσαλονίκη' },
			{ '@type': 'Place', name: 'Πυλαία, Θεσσαλονίκη' },
		],
		sameAs: [
			'https://www.instagram.com/sotiriadis.psychologist/',
			'https://www.instadoctor.gr/doctor/sotiriadis-michalis',
		],
	};
}
