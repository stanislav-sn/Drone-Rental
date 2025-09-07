import { Card, CardContent } from '@/components/ui/card';
import { Award, Clock, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import type { FC } from 'react';

const features = [
  {
    icon: Shield,
    title: 'Insured Fleet',
    description: 'All our drones are fully insured for your peace of mind',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock technical support and assistance',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Professional-grade drones from top manufacturers',
  },
];

export const Features: FC = () => {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-foreground mb-4 text-3xl font-bold lg:text-4xl">
            Why Choose SkyRent?
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            We make drone rental simple, reliable, and accessible for everyone
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full transition-shadow hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-foreground mb-4 text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
