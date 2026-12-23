import GreenRiyadhPage from '../../../components/projects/GreenRiyadhPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Green Riyadh Project | 7.5 Million Trees Target',
    description: 'An overview of the Green Riyadh project: its tree planting target, green space goals and use of treated water for irrigation.',
    alternates: { canonical: '/projects/green-riyadh' },
    openGraph: { url: 'https://sustainabilityhighway.com/projects/green-riyadh', images: ['/og-image.jpg'] },
};

export default function Page() {
    return <GreenRiyadhPage />;
}
