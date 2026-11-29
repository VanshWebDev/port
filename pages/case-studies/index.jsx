import Head from 'next/head'
import Color 	from '../../components/utils/page.colors.util'
import ComingSoon from '../../components/sections/comingsoon'

import colors 		from '../../content/case-studies/_colors.json'
import settings 	from '../../content/_settings.json'

//
export default function CaseStudies({}) {
	return (
		<>
			<Head><meta name="robots" content="noindex, follow" /></Head>
			<Color colors={colors} />
			<ComingSoon />
		</>
	)
}