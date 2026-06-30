import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { MembershipBenefits } from '@/entities';
import { Check } from 'lucide-react';

export default function MembershipPage() {
  const [benefits, setBenefits] = useState<MembershipBenefits[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await BaseCrudService.getAll<MembershipBenefits>('membershipbenefits');
        setBenefits(data.items);
      } catch (error) {
        console.error('Error loading benefits:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-primary via-primary to-primary-foreground/5 text-white py-24 md:py-32">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold">
              Subscription Plans
            </h1>
            <p className="font-paragraph text-xl text-white/90 max-w-2xl mx-auto">
              Choose the plan that fits your air quality needs and health goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      {!isLoading && benefits.length > 0 && (
        <section className="w-full py-20 md:py-28 bg-white">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className={`rounded-2xl overflow-hidden border transition-all ${
                    benefit.pricingTier === 'Premium'
                      ? 'bg-gradient-to-br from-secondary/20 to-accent/20 border-secondary shadow-2xl scale-105 md:scale-110'
                      : 'bg-white border-secondary/20 hover:border-secondary/40'
                  }`}
                >
                  {/* Badge */}
                  {benefit.pricingTier === 'Premium' && (
                    <div className="bg-secondary text-primary px-4 py-2 text-center font-heading font-bold text-sm">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8">
                    {/* Icon */}
                    {benefit.benefitIcon && (
                      <div className="h-16 w-16 mb-6 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Image
                          src={benefit.benefitIcon}
                          alt={benefit.benefitTitle || 'Plan'}
                          className="w-8 h-8"
                          width={32}
                          height={32}
                        />
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      {benefit.benefitTitle}
                    </h3>

                    {/* Price */}
                    {benefit.price && (
                      <div className="mb-6">
                        <p className="font-heading text-4xl font-bold text-secondary">
                          £{benefit.price}
                          <span className="text-lg text-foreground/60">/month</span>
                        </p>
                      </div>
                    )}

                    {/* Description */}
                    <p className="font-paragraph text-foreground/80 mb-6">
                      {benefit.description}
                    </p>

                    {/* AI Insight */}
                    {benefit.aiInsightDescription && (
                      <div className="bg-primary/5 rounded-lg p-4 mb-6 border-l-4 border-secondary">
                        <p className="font-heading font-bold text-secondary text-xs mb-1">
                          AI Feature
                        </p>
                        <p className="font-paragraph text-sm text-foreground/80">
                          {benefit.aiInsightDescription}
                        </p>
                      </div>
                    )}

                    {/* Features List */}
                    <ul className="space-y-3 mb-8">
                      {[
                        'Real-time air quality tracking',
                        'Personalized health insights',
                        'Mobile app access',
                        'Data export',
                        'Community features',
                      ].map((feature, fidx) => (
                        <li key={fidx} className="flex gap-3 items-start">
                          <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="font-paragraph text-sm text-foreground/80">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Button
                      className={`w-full font-heading font-bold ${
                        benefit.pricingTier === 'Premium'
                          ? 'bg-secondary hover:bg-secondary/90 text-primary'
                          : 'bg-primary hover:bg-primary/90 text-white'
                      }`}
                    >
                      Choose Plan
                    </Button>

                    {/* Learn More Link */}
                    {benefit.learnMoreUrl && (
                      <a
                        href={benefit.learnMoreUrl}
                        className="block text-center mt-4 font-paragraph text-sm text-secondary hover:text-secondary/80 transition-colors"
                      >
                        Learn more →
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Comparison */}
      <section className="w-full py-20 md:py-28 bg-primary/5">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              What's Included
            </h2>
            <p className="font-paragraph text-lg text-foreground/70 max-w-2xl mx-auto">
              All plans include the ANEMOS wearable device and access to our core features.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full bg-white rounded-xl overflow-hidden border border-secondary/20">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-6 py-4 text-left font-heading font-bold">Feature</th>
                  <th className="px-6 py-4 text-center font-heading font-bold">Basic</th>
                  <th className="px-6 py-4 text-center font-heading font-bold">Pro</th>
                  <th className="px-6 py-4 text-center font-heading font-bold">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Real-time Air Quality Data', basic: '✓', pro: '✓', premium: '✓' },
                  { feature: 'Mobile App', basic: '✓', pro: '✓', premium: '✓' },
                  { feature: 'Basic Insights', basic: '✓', pro: '✓', premium: '✓' },
                  { feature: 'AI Health Coach', basic: '✗', pro: '✓', premium: '✓' },
                  { feature: 'Condition-Specific Profiles', basic: '✗', pro: '✓', premium: '✓' },
                  { feature: 'Advanced Analytics', basic: '✗', pro: '✓', premium: '✓' },
                  { feature: 'Priority Support', basic: '✗', pro: '✗', premium: '✓' },
                  { feature: 'Custom Alerts', basic: '✗', pro: '✗', premium: '✓' },
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-primary/2'}
                  >
                    <td className="px-6 py-4 font-paragraph font-bold text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center font-heading font-bold text-foreground/60">
                      {row.basic}
                    </td>
                    <td className="px-6 py-4 text-center font-heading font-bold text-foreground/60">
                      {row.pro}
                    </td>
                    <td className="px-6 py-4 text-center font-heading font-bold text-secondary">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 md:py-28 bg-white">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Yes, you can change your plan at any time. Changes take effect on your next billing cycle.',
              },
              {
                q: 'Is there a free trial?',
                a: 'We offer a 14-day free trial of the Pro plan when you pre-order ANEMOS.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and Apple Pay.',
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Yes, you can cancel your subscription at any time with no penalties.',
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary/5 rounded-xl p-6 border border-secondary/20"
              >
                <h4 className="font-heading font-bold text-primary mb-3">{faq.q}</h4>
                <p className="font-paragraph text-foreground/80 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold">
              Start Your Air Quality Journey
            </h2>
            <p className="font-paragraph text-lg text-white/90 max-w-2xl mx-auto">
              Pre-order ANEMOS today and choose your subscription plan.
            </p>
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-primary font-heading font-bold text-base"
            >
              Pre-Order Now
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
