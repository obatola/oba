export const SITE_URL = "https://www.obatola.com";

// Legal name used for search; the page itself displays "Oba Seward-Evans"
export const FULL_NAME = "Obatola Seward-Evans";
export const DISPLAY_NAME = "Oba Seward-Evans";
export const JOB_TITLE = "Frontend Engineer";

export const SHARE_IMAGE = `${SITE_URL}/images/personal_website.png`;

export const PROFILE_LINKS = [
	"https://www.linkedin.com/in/obatola",
	"https://github.com/obatola",
];

// schema.org Person data: tells search engines both names refer to the same person
export const PERSON_JSON_LD = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: FULL_NAME,
	alternateName: DISPLAY_NAME,
	jobTitle: JOB_TITLE,
	url: SITE_URL,
	image: SHARE_IMAGE,
	sameAs: PROFILE_LINKS,
	worksFor: { "@type": "Organization", name: "Hypha", url: "https://www.hypha.co/" },
	address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
};
