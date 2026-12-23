import Link from 'next/link';
import { Metadata } from 'next';
import InfoPage from '../../components/InfoPage';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
    title: 'Terms of Use | Sustainability Highway',
    description: 'The terms that apply when you use the Sustainability Highway website.',
    alternates: { canonical: '/terms' },
    openGraph: { url: `${SITE.url}/terms`, title: 'Terms of Use | Sustainability Highway', images: ['/og-image.jpg'] },
};

export default function TermsPage() {
    return (
        <InfoPage title="Terms of Use" intro="These terms apply when you use sustainabilityhighway.com. If you do not agree with them, please do not use the site." updated="December 24, 2026">
            <section>
                <h2>1. Information only</h2>
                <p>The site publishes general information about sustainability and building standards. It is not engineering, legal, financial or certification advice, and using it does not create a professional relationship. Check current official documents and consult a qualified professional before acting on anything you read here.</p>
            </section>
            <section>
                <h2>2. Accuracy</h2>
                <p>We try to keep articles accurate and up to date, but standards, fees and regulations change. We do not guarantee that the content is complete, current or free of errors. You can <Link href="/contact">report an error</Link> at any time.</p>
            </section>
            <section>
                <h2>3. Using our content</h2>
                <p>You may read, print and share links to our articles, and quote short extracts if you credit Sustainability Highway and link to the original page. You may not republish whole articles or present them as your own without written permission.</p>
            </section>
            <section>
                <h2>4. Trademarks</h2>
                <p>LEED, Mostadam, Envision, WELL and other names belong to their respective owners. We use them only to describe those systems. Their use does not imply any affiliation or endorsement.</p>
            </section>
            <section>
                <h2>5. Acceptable use</h2>
                <p>You must not disrupt the site, try to access non-public areas without permission, or use the site to break the law.</p>
            </section>
            <section>
                <h2>6. Links and advertising</h2>
                <p>The site links to other websites and may show third-party advertising. We do not control those websites, products or services and are not responsible for them. Our <Link href="/privacy-policy">privacy policy</Link> explains how advertising cookies are used.</p>
            </section>
            <section>
                <h2>7. Liability</h2>
                <p>To the extent the law allows, we are not liable for losses that result from relying on the site or from the site being unavailable. Nothing in these terms limits liability that cannot be limited by law.</p>
            </section>
            <section>
                <h2>8. Governing law</h2>
                <p>These terms are governed by the laws of the Kingdom of Saudi Arabia, without affecting any mandatory consumer rights you have where you live.</p>
            </section>
            <section>
                <h2>9. Changes</h2>
                <p>We may update these terms. The date at the top shows when they last changed.</p>
            </section>
        </InfoPage>
    );
}
