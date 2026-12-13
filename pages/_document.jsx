import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
                    integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3W6A=="
                    crossorigin="anonymous"
                    referrerpolicy="no-referrer"
                />

                {/* Primary favicon */}
                <link
                    rel="icon"
                    type="image/png"
                    sizes="192x192"
                    href="/favicon/android-chrome-192x192.png"
                />

                {/* Apple devices */}
                <link
                    rel="apple-touch-icon"
                    sizes="180x180"
                    href="/favicon/apple-touch-icon.png"
                />

                {/* Web manifest */}
                <link
                    rel="manifest"
                    href="/favicon/site.webmanifest"
                />

                {/* Safari */}
                <link
                    rel="mask-icon"
                    href="/favicon/safari-pinned-tab.svg"
                    color="#5bbad5"
                />

                <meta
                    name="msapplication-TileColor"
                    content="#da532c"
                />
                <meta
                    name="msapplication-config"
                    content="/favicon/browserconfig.xml"
                />
                <meta
                    name="theme-color"
                    content="#ffffff"
                />
            </Head>

            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}