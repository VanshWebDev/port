// Core packages
import Head from 'next/head'
import { useRouter } from 'next/router'
import { Analytics } from '@vercel/analytics/react';
import { LazyMotion, domAnimation } from "framer-motion"
import '../styles/css/blueHighlight.css'


// Utils
import SetGridGap from '../components/utils/set.grid.util'

// Structure
import Layout from '../components/layout/layout'

// CSS reset (https://github.com/elad2412/the-new-css-reset.git)
import "../node_modules/the-new-css-reset/css/reset.css"

// Fontsource local font import (https://github.com/fontsource/fontsource)
import "@fontsource/fira-code/400.css"
import "@fontsource/fira-code/600.css"
import "@fontsource/inter/400.css"
import "@fontsource/inter/700.css"
import "@fontsource/inter/800.css"

// Devicon import (https://github.com/devicons/devicon)
import '../node_modules/devicon/devicon.min.css'

// Global css
import '../styles/css/variables.css'
import '../styles/css/global.css'

// SEO
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, OG_IMAGE, personSchema, websiteSchema } from '../content/seo'

/**
 * _app.jsx
 *
 * @param {?} Component
 * @param {?} pageProps
 * @returns
 */
export default function MyApp({ Component, pageProps }) {
	const router = useRouter()
	// Canonical URL: always the vanshx.com version, without query string / hash
	const path = router.asPath.split('?')[0].split('#')[0]
	const canonical = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`

	return (
		<>
		<Head>
			<title>{DEFAULT_TITLE}</title>
			<meta name="viewport" content="width=device-width, initial-scale=1" />
			<meta name="description" content={DEFAULT_DESCRIPTION} />
			<meta name="author" content="Vansh Kumar" />
			<meta name="robots" content="index, follow, max-image-preview:large" />
			<link rel="canonical" href={canonical} />

			<meta property="og:type" content="website" />
			<meta property="og:site_name" content={SITE_NAME} />
			<meta property="og:title" content={DEFAULT_TITLE} />
			<meta property="og:description" content={DEFAULT_DESCRIPTION} />
			<meta property="og:url" content={canonical} />
			<meta property="og:image" content={OG_IMAGE} />
			<meta property="og:image:alt" content="Vansh Kumar (vanshx) portfolio preview" />
			<meta property="og:locale" content="en_IN" />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={DEFAULT_TITLE} />
			<meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
			<meta name="twitter:image" content={OG_IMAGE} />

			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
			/>
		</Head>
		<LazyMotion features={domAnimation}>
			<Layout>
				<Component {...pageProps} />
				<SetGridGap />
				<Analytics />
			</Layout>
		</LazyMotion>
		</>
	)
}