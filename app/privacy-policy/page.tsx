import Link from 'next/link';
import { Metadata } from 'next';
import InfoPage from '../../components/InfoPage';
import CookieSettingsButton from '../../components/CookieSettingsButton';
import { SITE, SOCIALS } from '../../lib/site';

export const metadata: Metadata = {
    title: 'Privacy Policy | Sustainability Highway',
    description: 'What data Sustainability Highway handles, how Google advertising cookies work on this site, and the choices you have.',
    alternates: { canonical: '/privacy-policy' },
    openGraph: { url: `${SITE.url}/privacy-policy`, title: 'Privacy Policy | Sustainability Highway', images: ['/og-image.jpg'] },
};

export default function PrivacyPolicyPage() {
    return (
        <InfoPage title="Privacy Policy" intro="This policy explains what data is handled when you visit sustainabilityhighway.com, and the choices you have." updated="December 24, 2026">
            <section>
                <h2>1. Who we are</h2>
                <p>Sustainability Highway, based in {SITE.location}, runs this website. {SITE.contactEmail
                    ? <>For privacy questions or requests, email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</>
                    : <>For privacy questions or requests, send a private message to our <a href={SOCIALS.linkedin}>LinkedIn</a> or <a href={SOCIALS.facebook}>Facebook</a> page.</>}</p>
            </section>
            <section>
                <h2>2. Data we handle</h2>
                <ul>
                    <li><strong>Messages you send us.</strong> The website itself does not collect or store messages. If you write to us by email or on a social network, we receive your contact details or profile name and your message, and use them to reply. Social networks handle messages under their own privacy policies.</li>
                    <li><strong>Technical logs.</strong> Our hosting provider, Vercel, processes data such as your IP address, browser type and the pages requested, in order to deliver and protect the site.</li>
                    <li><strong>Your cookie choice.</strong> We save your advertising cookie choice in your browser’s local storage so that we do not ask on every page.</li>
                </ul>
                <p>Readers do not need an account. We do not sell the messages you send us.</p>
            </section>
            <section>
                <h2>3. Advertising and cookies</h2>
                <p>This site uses Google AdSense. If you accept advertising cookies:</p>
                <ul>
                    <li>Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites.</li>
                    <li>Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the internet.</li>
                    <li>Google and its partners may also use cookies, web beacons, IP addresses and other identifiers to limit how often you see an ad, measure ads and prevent fraud.</li>
                </ul>
                <p>The AdSense script loads with the page, but we tell it not to request ads until you accept. If you decline, we do not request ads. In some regions Google shows its own consent message instead of ours, and your choices there apply.</p>
                <p>You can opt out of personalised advertising in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or opt out of some other vendors at <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">aboutads.info</a>. Google explains more in <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.</p>
                <p><CookieSettingsButton className="text-[#4CAF50] underline">Change your cookie choice</CookieSettingsButton></p>
            </section>
            <section>
                <h2>4. Other third parties</h2>
                <p>Many photographs load from Unsplash, and some pages load fonts from Google. Those services receive your IP address and browser details when your browser requests the files. Links to other websites, including our social media pages, are covered by those websites’ own policies.</p>
            </section>
            <section>
                <h2>5. Legal basis and international processing</h2>
                <p>Where the law requires a legal basis, we rely on your consent for advertising cookies, and on our legitimate interests in answering messages and keeping the site secure. Our providers may process data outside your country, including in the United States.</p>
            </section>
            <section>
                <h2>6. How long we keep data</h2>
                <p>We keep messages for as long as we need them to deal with your message or meet a legal obligation. Your cookie choice stays in your browser until you change it or clear your browser data.</p>
            </section>
            <section>
                <h2>7. Your rights</h2>
                <p>Depending on where you live, including under Saudi Arabia’s Personal Data Protection Law, the GDPR and some US state laws, you may have the right to access, correct or delete your personal data, to object to or restrict its use, and to withdraw consent. Contact us as described in section 1 to make a request. You can also complain to your local data protection authority.</p>
            </section>
            <section>
                <h2>8. Children</h2>
                <p>The site is written for adults and professionals. We do not knowingly collect personal data from children under 13. If you believe a child has sent us personal data, please contact us and we will delete it.</p>
            </section>
            <section>
                <h2>9. Changes</h2>
                <p>If we change this policy, we will update the date at the top. The <Link href="/terms">terms of use</Link> also apply to the site.</p>
            </section>
        </InfoPage>
    );
}
