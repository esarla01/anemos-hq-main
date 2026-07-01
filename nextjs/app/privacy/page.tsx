import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy — ANEMOS',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <h1 className="font-heading text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="font-paragraph text-sm text-white/40 mb-10">Last updated: 4 April 2026</p>

        <div className="space-y-8 font-paragraph text-sm text-white/70 leading-relaxed">
          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Who we are</h2>
            <p>
              ANEMOS is a personal air quality sensor developed at Imperial College London&apos;s IX Centre.
              This website (anemoshq.com) is operated by the ANEMOS team. If you have questions about
              this policy, you can reach us at anemoshq@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">What data we collect</h2>
            <p className="mb-3">When you sign up to our waitlist or express interest in a pre-order, we collect:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Your name (optional)</li>
              <li>Your email address</li>
              <li>Your reason for interest (selected from a list)</li>
              <li>Any additional text you provide in the &quot;Other&quot; field</li>
              <li>Which button you clicked (e.g. waitlist or pre-order)</li>
              <li>Which product tier you selected (Breeze or Storm)</li>
            </ul>
            <p className="mt-3">
              We also use Google Analytics to collect anonymous usage data such as page views,
              scroll depth, and button clicks. This data does not identify you personally.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Why we collect it</h2>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>To notify you when ANEMOS launches or when pre-orders open</li>
              <li>To understand demand for different product tiers</li>
              <li>To learn what matters most to potential customers</li>
              <li>To improve our website and product based on visitor behaviour</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">How we store it</h2>
            <p>
              Waitlist and pre-order data is stored securely in Google Sheets, accessible only to
              the ANEMOS team. Analytics data is processed by Google Analytics. We do not store
              payment information, as we do not process payments on this site.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Who we share it with</h2>
            <p>
              We do not sell, rent, or share your personal data with third parties. The only
              external services that process data on our behalf are Google Sheets (for form
              submissions) and Google Analytics (for anonymous site analytics).
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Cookies</h2>
            <p>
              Google Analytics uses cookies to distinguish unique visitors and track sessions.
              These cookies do not contain personal information. You can disable cookies in your
              browser settings at any time.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Your rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-1 pl-2 mt-2">
              <li>Request a copy of the data we hold about you</li>
              <li>Ask us to delete your data</li>
              <li>Withdraw your consent at any time</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, email us at anemoshq@gmail.com and we will
              respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-white mb-3">Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Any changes will be posted on this page
              with an updated date.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
