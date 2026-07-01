import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { ProductHighlights } from '@/entities';

export default function ProductPage() {
  const [highlights, setHighlights] = useState<ProductHighlights[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await BaseCrudService.getAll<ProductHighlights>('producthighlights');
        setHighlights(data.items);
      } catch (error) {
        console.error('Error loading highlights:', error);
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
              The ANEMOS Device
            </h1>
            <p className="font-paragraph text-xl text-white/90 max-w-2xl mx-auto">
              Sleek, wearable air quality sensor. Powerful, personalized insights. Your air, explained.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-primary font-heading font-bold"
              >
                Pre-Order Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-heading font-bold"
              >
                View Specs
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Highlights */}
      {!isLoading && highlights.length > 0 && (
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
                Premium Engineering
              </h2>
              <p className="font-paragraph text-lg text-foreground/70 max-w-2xl mx-auto">
                Every component designed for accuracy, comfort, and durability.
              </p>
            </motion.div>

            <div className="space-y-16">
              {highlights.map((highlight, idx) => (
                <motion.div
                  key={highlight._id}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {highlight.highlightImage && (
                    <div className="h-80 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl overflow-hidden">
                      <Image
                        src={highlight.highlightImage}
                        alt={highlight.highlightTitle || 'Product'}
                        className="w-full h-full object-cover"
                        width={600}
                        height={500}
                      />
                    </div>
                  )}
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-heading text-4xl font-bold text-primary mb-4">
                        {highlight.highlightTitle}
                      </h3>
                      <p className="font-paragraph text-lg text-foreground/80 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                    {highlight.material && (
                      <div className="bg-secondary/10 border-l-4 border-secondary px-6 py-4 rounded">
                        <p className="font-heading font-bold text-secondary text-sm mb-1">
                          Material
                        </p>
                        <p className="font-paragraph text-foreground/80">{highlight.material}</p>
                      </div>
                    )}
                    {highlight.sensorType && (
                      <div className="bg-accent/10 border-l-4 border-accent px-6 py-4 rounded">
                        <p className="font-heading font-bold text-accent text-sm mb-1">
                          Sensor Technology
                        </p>
                        <p className="font-paragraph text-foreground/80">{highlight.sensorType}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Specifications Section */}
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
              Key Specifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Battery Life', value: '7 Days', icon: '🔋' },
              { label: 'Weight', value: '8g', icon: '⚖️' },
              { label: 'Water Resistant', value: 'IP67', icon: '💧' },
              { label: 'Sensors', value: '6 Types', icon: '📡' },
            ].map((spec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 border border-secondary/20 text-center"
              >
                <p className="text-4xl mb-3">{spec.icon}</p>
                <p className="font-heading font-bold text-primary text-lg mb-1">{spec.value}</p>
                <p className="font-paragraph text-sm text-foreground/70">{spec.label}</p>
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
              Ready to Make Your Air Visible?
            </h2>
            <p className="font-paragraph text-lg text-white/90 max-w-2xl mx-auto">
              Pre-order ANEMOS today and join the air quality revolution.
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
