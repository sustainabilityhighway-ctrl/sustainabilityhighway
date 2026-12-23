import Link from 'next/link';
import { Metadata } from 'next';
import InfoPage from '../../components/InfoPage';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
    title: 'Editorial Standards | Sustainability Highway',
    description: 'How Sustainability Highway chooses sources, uses AI tools, handles corrections and keeps advertising separate from its articles.',
    alternates: { canonical: '/editorial-standards' },
    openGraph: { url: `${SITE.url}/editorial-standards`, title: 'Editorial Standards | Sustainability Highway', images: ['/og-image.jpg'] },
};

export default function EditorialStandardsPage() {
    return (
        <InfoPage title="Editorial Standards" intro="These are the standards we apply to the articles on this site." updated="December 24, 2026">
            <section>
                <h2>Sources</h2>
                <ul>
                    <li>We prefer primary sources: rating system manuals, standards bodies, government publications and international organisations.</li>
                    <li>Articles list their main sources at the end, so readers can check them.</li>
                    <li>When we can only find secondary or conflicting sources, we say so.</li>
                    <li>We describe targets as targets, and do not present them as results.</li>
                </ul>
            </section>
            <section>
                <h2>Use of AI tools</h2>
                <p>We use AI tools to help draft, edit and fact-check articles. AI tools can make mistakes, which is why we list sources and invite corrections. We do not present AI tools as human authors.</p>
            </section>
            <section>
                <h2>Authors and qualifications</h2>
                <p>We name a person as an author only when a real person has taken responsibility for the article. We list a professional qualification only when it has been checked. See the <Link href="/authors">authors page</Link>.</p>
            </section>
            <section>
                <h2>Updates and corrections</h2>
                <p>Rating systems change. Each article shows when it was last updated and, where it matters, which version of a standard it describes. If you find an error, please <Link href="/contact">tell us</Link> which page and what is wrong. We correct confirmed errors on the page itself.</p>
            </section>
            <section>
                <h2>Advertising and independence</h2>
                <p>Advertising is supplied by third parties and is separate from our articles. If we ever publish sponsored content, we will label it clearly.</p>
            </section>
            <section>
                <h2>Images</h2>
                <p>Most photographs are stock images used for illustration. Unless a caption says so, they do not show the project being discussed.</p>
            </section>
            <section>
                <h2>Limits of our content</h2>
                <p>Our articles are general information, not engineering, legal or certification advice. Always check the current official documents and consult a qualified professional before making project decisions.</p>
            </section>
        </InfoPage>
    );
}
