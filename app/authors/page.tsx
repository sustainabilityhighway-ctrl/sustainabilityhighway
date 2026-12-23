import Link from 'next/link';
import { Metadata } from 'next';
import InfoPage from '../../components/InfoPage';
import { AUTHORS } from '../../lib/authors';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
    title: 'Authors | Sustainability Highway',
    description: 'Who writes for Sustainability Highway, how articles are attributed and how professional qualifications are checked.',
    alternates: { canonical: '/authors' },
    openGraph: { url: `${SITE.url}/authors`, title: 'Authors | Sustainability Highway', images: ['/og-image.jpg'] },
};

export default function AuthorsPage() {
    return (
        <InfoPage title="Authors" intro="Who our articles are attributed to, and what that means.">
            {AUTHORS.map((author) => (
                <section key={author.slug} id={author.slug} className="scroll-mt-32">
                    <h2>{author.name}</h2>
                    <p className="text-[#C5A059] font-semibold">{author.role}</p>
                    <p>{author.bio}</p>
                    {author.credentials.length > 0 && (
                        <ul>
                            {author.credentials.map((credential) => (
                                <li key={credential.name}>
                                    {credential.name}, {credential.issuer}
                                    {credential.verifyUrl && <> (<a href={credential.verifyUrl} target="_blank" rel="noopener noreferrer">verify</a>)</>}
                                </li>
                            ))}
                        </ul>
                    )}
                    {author.profileUrl && <p><a href={author.profileUrl} target="_blank" rel="noopener noreferrer">Professional profile</a></p>}
                </section>
            ))}
            <section id="sustainability-highway" className="scroll-mt-32">
                <h2>Sustainability Highway</h2>
                <p>Articles with the byline “Sustainability Highway” are published by the website as an organisation. This byline does not represent a named individual and does not claim any professional accreditation, such as LEED AP or Mostadam AP.</p>
                <p>These articles are prepared with the help of AI tools and follow our <Link href="/editorial-standards">editorial standards</Link>. Their main sources are listed at the end of each article.</p>
            </section>
            <section>
                <h2>Write for us</h2>
                <p>We welcome contributions from people who work in sustainability, engineering and construction. Contributors are published under their own name, and we ask for evidence of any qualification before listing it. <Link href="/contact">Get in touch</Link> to discuss an idea.</p>
            </section>
        </InfoPage>
    );
}
