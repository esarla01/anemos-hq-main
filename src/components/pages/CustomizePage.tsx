import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { CustomizationOptions } from '@/entities';

export default function CustomizePage() {
  const [options, setOptions] = useState<CustomizationOptions[]>([]);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await BaseCrudService.getAll<CustomizationOptions>('customizationoptions');
        const availableOptions = data.items.filter((opt) => opt.isAvailable);
        setOptions(availableOptions);
        if (availableOptions.length > 0) {
          setSelectedColor(availableOptions[0]._id);
        }
      } catch (error) {
        console.error('Error loading customization options:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const selectedOption = options.find((opt) => opt._id === selectedColor);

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
              Customize Your ANEMOS
            </h1>
            <p className="font-paragraph text-xl text-white/90 max-w-2xl mx-auto">
              Choose your perfect color and personalize your air quality sensor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Customization Section */}
      {!isLoading && options.length > 0 && (
        <section className="w-full py-20 md:py-28 bg-white">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-12 aspect-square flex items-center justify-center overflow-hidden">
                  {selectedOption?.colorImage ? (
                    <Image
                      src={selectedOption.colorImage}
                      alt={selectedOption.colorName || 'Color'}
                      className="w-full h-full object-cover"
                      width={500}
                      height={500}
                    />
                  ) : (
                    <div className="text-center">
                      <div className="text-6xl mb-4">◯</div>
                      <p className="text-foreground/60 font-paragraph">
                        {selectedOption?.colorName || 'Select a color'}
                      </p>
                    </div>
                  )}
                </div>

                {selectedOption && (
                  <motion.div
                    key={selectedOption._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                        {selectedOption.colorName}
                      </h3>
                      <p className="font-paragraph text-foreground/80">
                        {selectedOption.colorDescription}
                      </p>
                    </div>

                    {selectedOption.colorHexCode && (
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border-2 border-secondary shadow-md"
                          style={{ backgroundColor: selectedOption.colorHexCode }}
                        ></div>
                        <div>
                          <p className="font-heading font-bold text-sm text-foreground/60">
                            Color Code
                          </p>
                          <p className="font-heading font-bold text-lg text-primary">
                            {selectedOption.colorHexCode}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>

              {/* Options */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-heading text-3xl font-bold text-primary mb-2">
                    Choose Your Color
                  </h2>
                  <p className="font-paragraph text-foreground/70">
                    Select from our premium color options, each designed to complement your style.
                  </p>
                </div>

                <div className="space-y-4">
                  {options.map((option) => (
                    <motion.button
                      key={option._id}
                      onClick={() => setSelectedColor(option._id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                        selectedColor === option._id
                          ? 'border-secondary bg-secondary/10'
                          : 'border-secondary/20 hover:border-secondary/40 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {option.colorHexCode && (
                          <div
                            className="w-12 h-12 rounded-lg border-2 border-secondary shadow-md flex-shrink-0"
                            style={{ backgroundColor: option.colorHexCode }}
                          ></div>
                        )}
                        <div className="flex-1">
                          <p className="font-heading font-bold text-primary">
                            {option.colorName}
                          </p>
                          <p className="font-paragraph text-sm text-foreground/70">
                            {option.colorDescription}
                          </p>
                        </div>
                        {selectedColor === option._id && (
                          <div className="text-secondary font-bold text-lg">✓</div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>

                <div className="bg-secondary/10 rounded-xl p-6 border border-secondary/20">
                  <p className="font-heading font-bold text-secondary text-sm mb-2">
                    Device Price
                  </p>
                  <p className="font-heading text-3xl font-bold text-primary">£150</p>
                  <p className="font-paragraph text-sm text-foreground/70 mt-2">
                    Plus your choice of subscription plan
                  </p>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-secondary hover:bg-secondary/90 text-primary font-heading font-bold text-base"
                >
                  Add to Cart
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/5 font-heading font-bold"
                >
                  View Subscription Plans
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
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
              Premium Materials & Design
            </h2>
            <p className="font-paragraph text-lg text-foreground/70 max-w-2xl mx-auto">
              Every ANEMOS device is crafted with premium materials for durability and comfort.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Durable Materials',
                description: 'Aerospace-grade aluminum and premium polymers built to last.',
                icon: '🛡️',
              },
              {
                title: 'Comfortable Fit',
                description: 'Lightweight design (8g) with ergonomic contours for all-day wear.',
                icon: '✨',
              },
              {
                title: 'Water Resistant',
                description: 'IP67 rating protects against sweat, rain, and splashes.',
                icon: '💧',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 border border-secondary/20 text-center"
              >
                <p className="text-5xl mb-4">{feature.icon}</p>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="font-paragraph text-foreground/80">{feature.description}</p>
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
              Ready to Customize?
            </h2>
            <p className="font-paragraph text-lg text-white/90 max-w-2xl mx-auto">
              Pre-order your ANEMOS today and choose your perfect color.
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
