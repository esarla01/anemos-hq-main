import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BaseCrudService } from '@/integrations';
import { TechSpecifications } from '@/entities';

export default function TechSpecsPage() {
  const [specs, setSpecs] = useState<TechSpecifications[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await BaseCrudService.getAll<TechSpecifications>('techspecifications');
        setSpecs(data.items);
      } catch (error) {
        console.error('Error loading specs:', error);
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
              Technical Specifications
            </h1>
            <p className="font-paragraph text-xl text-white/90 max-w-2xl mx-auto">
              Detailed specs for the ANEMOS wearable air quality sensor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specifications */}
      {!isLoading && specs.length > 0 && (
        <section className="w-full py-20 md:py-28 bg-white">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <div className="space-y-8">
              {specs.map((spec, idx) => (
                <motion.div
                  key={spec._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 border border-secondary/20"
                >
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">
                    {spec.specificationCategory}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {spec.details && (
                      <div>
                        <p className="font-heading font-bold text-secondary text-sm mb-2">
                          Details
                        </p>
                        <p className="font-paragraph text-foreground/80">{spec.details}</p>
                      </div>
                    )}

                    {spec.sensorType && (
                      <div>
                        <p className="font-heading font-bold text-secondary text-sm mb-2">
                          Sensor Type
                        </p>
                        <p className="font-paragraph text-foreground/80">{spec.sensorType}</p>
                      </div>
                    )}

                    {spec.batteryLife && (
                      <div>
                        <p className="font-heading font-bold text-secondary text-sm mb-2">
                          Battery Life
                        </p>
                        <p className="font-paragraph text-foreground/80">{spec.batteryLife}</p>
                      </div>
                    )}

                    {spec.compatibility && (
                      <div>
                        <p className="font-heading font-bold text-secondary text-sm mb-2">
                          Compatibility
                        </p>
                        <p className="font-paragraph text-foreground/80">{spec.compatibility}</p>
                      </div>
                    )}

                    {spec.supportedLanguages && (
                      <div className="md:col-span-2">
                        <p className="font-heading font-bold text-secondary text-sm mb-2">
                          Supported Languages
                        </p>
                        <p className="font-paragraph text-foreground/80">{spec.supportedLanguages}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Comparison Table */}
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
              How ANEMOS Compares
            </h2>
            <p className="font-paragraph text-lg text-foreground/70 max-w-2xl mx-auto">
              See why ANEMOS is the premium choice for personal air quality monitoring.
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
                  <th className="px-6 py-4 text-center font-heading font-bold">ANEMOS</th>
                  <th className="px-6 py-4 text-center font-heading font-bold">Atmotube</th>
                  <th className="px-6 py-4 text-center font-heading font-bold">Plume Labs</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Personal Exposure Tracking', anemos: '✓', atmotube: '✓', plume: '✓' },
                  { feature: 'AI-Powered Insights', anemos: '✓', atmotube: '✗', plume: '✗' },
                  { feature: 'Wearable Form Factor', anemos: '✓', atmotube: '✗', plume: '✗' },
                  { feature: 'Real-Time Alerts', anemos: '✓', atmotube: '✓', plume: '✓' },
                  { feature: 'Health Condition Profiles', anemos: '✓', atmotube: '✗', plume: '✗' },
                  { feature: 'Crowdsourced Intelligence', anemos: '✓', atmotube: '✗', plume: '✓' },
                  { feature: '7-Day Battery Life', anemos: '✓', atmotube: '✗', plume: '✗' },
                  { feature: 'Premium Design', anemos: '✓', atmotube: '✗', plume: '✓' },
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-primary/2'}
                  >
                    <td className="px-6 py-4 font-paragraph font-bold text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center font-heading font-bold text-secondary">
                      {row.anemos}
                    </td>
                    <td className="px-6 py-4 text-center font-paragraph text-foreground/60">
                      {row.atmotube}
                    </td>
                    <td className="px-6 py-4 text-center font-paragraph text-foreground/60">
                      {row.plume}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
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
              Experience the Difference
            </h2>
            <p className="font-paragraph text-lg text-white/90 max-w-2xl mx-auto">
              Pre-order ANEMOS today and get early access to our AI-powered app.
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
