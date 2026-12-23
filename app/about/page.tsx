import Link from 'next/link';
import { Metadata } from 'next';
import InfoPage from '../../components/InfoPage';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
    title: 'About Us | Sustainability Highway',
    description: 'Sustainability Highway is an information website about green building standards and sustainability in Saudi Arabia, covering LEED, Mostadam, Envision and WELL.',
    alternates: { canonical: '/about' },
    openGraph: { url: `${SITE.url}/about`, title: 'About Us | Sustainability Highway', images: ['/og-image.jpg'] },
};

export default function AboutPage() {
    return (
        <InfoPage
            title="About Us"
            intro="Sustainability Highway is an information website about green building standards and sustainability in Saudi Arabia."
        >
            <section>
                <h2>What we publish</h2>
                <p>We write guides for developers, architects, engineers, students and anyone else who needs to understand how sustainability rating systems work. Our main topics are:</p>
                <ul>
                    <li><Link href="/leed-guide">LEED</Link> and its credits, prerequisites and certification process</li>
                    <li><Link href="/projects/mostadam">Mostadam</Link>, the Saudi rating system for buildings and communities</li>
                    <li><Link href="/projects/envision">Envision</Link> for infrastructure and <Link href="/projects/well">WELL</Link> for occupant health</li>
                    <li>Saudi programmes such as the Saudi Green Initiative and <Link href="/projects/green-riyadh">Green Riyadh</Link></li>
                </ul>
            </section>
            <section>
                <h2>What we do not do</h2>
                <p>We do not provide consultancy, design, construction or certification services. We are independent of USGBC, GBCI, Sustainable Building (Mostadam), the Institute for Sustainable Infrastructure, the International WELL Building Institute and the Saudi government, and none of them endorses this website.</p>
            </section>
            <section>
                <h2>How we work</h2>
                <p>Our <Link href="/editorial-standards">editorial standards</Link> explain how we use sources, how we use AI tools and how we handle corrections. The <Link href="/authors">authors page</Link> explains who articles are attributed to.</p>
            </section>
            <section>
                <h2>How the site is funded</h2>
                <p>The site is free to read. It may show advertising supplied by Google AdSense. Advertisers do not choose or approve our articles. See the <Link href="/privacy-policy">privacy policy</Link> for how advertising cookies work.</p>
            </section>
            <section>
                <h2>Contact</h2>
                <p>We are based in {SITE.location}. To ask a question or report an error, use the <Link href="/contact">contact page</Link>.</p>
            </section>
        </InfoPage>
    );
}
