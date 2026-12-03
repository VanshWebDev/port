// Central SEO config. Edit values here, they are used site-wide (see pages/_app.jsx).
export const SITE_URL = 'https://vanshx.com'
export const SITE_NAME = 'Vansh Kumar | vanshx'

export const DEFAULT_TITLE =
	'Vansh Kumar (vanshx) | Full Stack MERN Developer & Software Engineer'

export const DEFAULT_DESCRIPTION =
	'Vansh Kumar, also known as vanshx, is a Full Stack MERN developer and software & IoT engineer (React, Next.js, Node.js, MongoDB, AWS). Explore projects built for Indian Railway, and follow vanshx content on Instagram.'

export const OG_IMAGE = `${SITE_URL}/img/preview.png`
export const SITE_LOGO = `${SITE_URL}/favicon/android-chrome-512x512.png`

// Every profile you own. Google uses these to connect vanshx.com with you.
export const SOCIAL_PROFILES = [
	'https://www.instagram.com/kumar_vanshx/',
	'https://github.com/VanshWebDev',
	'https://www.linkedin.com/in/vansh-kumar-/',
	'https://leetcode.com/u/DevVanshKumar/',
	'https://www.hackerrank.com/profile/vanshvanshkumar1',
]

export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	'@id': `${SITE_URL}/#person`,
	name: 'Vansh Kumar',
	alternateName: ['vanshx', 'Kumar Vansh', 'Vansh Kumar vanshx', 'kumar_vanshx', 'vansh kumar SDE', 'vansh kumar software engineer', 'vanshx content creator', 'vansh contend creator'],
	url: SITE_URL,
	image: OG_IMAGE,
	jobTitle: 'Full Stack Developer & Software Engineer',
	description: DEFAULT_DESCRIPTION,
	knowsAbout: [
		'React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript',
		'Redux Toolkit', 'AWS', 'IoT', 'Raspberry Pi', 'Content creation',
	],
	sameAs: SOCIAL_PROFILES,
}

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${SITE_URL}/#website`,
	name: 'Vansh Kumar | vanshx',
	alternateName: ['vanshx', 'vanshx.com'],
	url: SITE_URL,
	inLanguage: 'en',
	image: SITE_LOGO,
	publisher: { '@id': `${SITE_URL}/#person` },
}
