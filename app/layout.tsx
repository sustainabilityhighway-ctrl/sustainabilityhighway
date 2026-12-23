import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'

import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AdConsent from '../components/AdConsent'

// Just standard layout for now.

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

export const metadata: Metadata = {
    metadataBase: new URL('https://sustainabilityhighway.com'),
    title: 'Sustainability Highway | Vision 2030 LEED & Mostadam Insights in Saudi Arabia',
    description: 'Sustainability insights for Vision 2030 projects in KSA. LEED certification guides, Mostadam rating info, and green building news for Saudi Arabia.',
    keywords: 'Vision 2030, LEED KSA, Mostadam, sustainability Saudi Arabia, green building, NEOM, construction KSA updates',
    authors: [{ name: 'Sustainability Highway' }],
    robots: 'index, follow',
    icons: {
        icon: '/sh-icon.svg',
        apple: '/sh-icon.svg',
    },
    openGraph: {
        type: 'website',
        url: 'https://sustainabilityhighway.com/',
        title: 'Sustainability Highway | Vision 2030 LEED & Mostadam Insights',
        description: 'Sustainability insights for Vision 2030 projects in KSA. LEED certification guides, Mostadam rating info, and green building news.',
        images: ['https://sustainabilityhighway.com/og-image.jpg'],
    },
    twitter: {
        card: 'summary_large_image',
        site: '@Sustainabi66623',
        title: 'Sustainability Highway | Vision 2030 LEED & Mostadam Insights',
        description: 'Sustainability insights for Vision 2030 projects in KSA. LEED certification guides, Mostadam rating info, and green building news.',
        images: ['https://sustainabilityhighway.com/og-image.jpg'],
    },
    verification: {
        google: 'EcdC6EyGCS6HBJ_oNALXTQE2Go5QH7Dew_7jWwa0aU4',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
            <head>
                {/* Must run before the AdSense script: no ad requests until AdConsent allows them. */}
                <script dangerouslySetInnerHTML={{ __html: '(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;' }} />
                <script
                    async
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1796167759884670"
                    crossOrigin="anonymous"
                />
            </head>
            <body className="font-sans antialiased text-[#F7FAF7] bg-[#041612]" suppressHydrationWarning>
                <div className="noise-overlay"></div>
                <Navbar />
                {children}
                <Footer />
                <AdConsent />
            </body>
        </html>
    )
}
