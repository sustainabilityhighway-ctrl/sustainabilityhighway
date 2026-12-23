import Contact from '../../components/Contact';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Sustainability Highway | Riyadh KSA',
    description: 'Contact Sustainability Highway with a question, an article correction, a privacy request or an idea for a contribution.',
    alternates: { canonical: '/contact' },
    openGraph: {
        images: ['/og-image.jpg'],
        url: 'https://sustainabilityhighway.com/contact',
    }
}

export default function ContactPage() {
    return <Contact />;
}
