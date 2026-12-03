// Default core packages
import { Html, Head, Main, NextScript } from 'next/document'
import { SITE_URL } from '../content/seo'

/**
 * Load custom scripts in <Head>
 * 
 * @returns <Html>
 */
export default function Document() {
	return (
		<Html lang="en">
			<Head>
			    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A==" crossorigin="anonymous" referrerpolicy="no-referrer" />
				{/* Google Search reads homepage icons. Root /favicon.ico is what Googlebot fetches by default. */}
				<link rel="icon" href={`${SITE_URL}/favicon.ico`} sizes="48x48" />
				<link rel="shortcut icon" href={`${SITE_URL}/favicon.ico`} />
				<link
					rel="icon"
					type="image/png"
					sizes="192x192"
					href={`${SITE_URL}/favicon/android-chrome-192x192.png`}
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="512x512"
					href={`${SITE_URL}/favicon/android-chrome-512x512.png`}
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="48x48"
					href={`${SITE_URL}/favicon/favicon-48x48.png`}
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="32x32"
					href={`${SITE_URL}/favicon/favicon-32x32.png`}
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="16x16"
					href={`${SITE_URL}/favicon/favicon-16x16.png`}
				/>
				<link
					rel="apple-touch-icon"
					sizes="180x180"
					href={`${SITE_URL}/favicon/apple-touch-icon.png`}
				/>
				<link rel="manifest" href={`${SITE_URL}/favicon/site.webmanifest`} />
				<link
					rel="mask-icon"
					href={`${SITE_URL}/favicon/safari-pinned-tab.svg`}
					color="#5bbad5"
				/>
				<meta name="msapplication-TileColor" content="#da532c" />
				<meta name="msapplication-config" content="/favicon/browserconfig.xml" />
				<meta name="theme-color" content="#ffffff" />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
