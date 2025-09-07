import { motion } from 'motion/react';
import type { FC } from 'react';
import { Check } from 'lucide-react';

const benefits = [
  'No maintenance costs',
  'Latest drone technology',
  'Flexible rental periods',
  'Professional support',
  'Instant availability',
  'Competitive pricing',
];

export const Benefits: FC = () => {
  return (
    <section className="bg-muted/50 py-20 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-foreground mb-6 text-3xl font-bold lg:text-4xl">
              Everything You Need, Nothing You Don't
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Skip the hassles of ownership and focus on what matters - your
              project.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
                  <span className="text-foreground">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-auto w-full rounded-2xl shadow-xl"
            >
              <source
                src="/videos/drone.webm"
                type="video/webm"
              />
              Sorry, your browser doesn't support embedded videos.
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
