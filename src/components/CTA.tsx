import { motion } from 'motion/react';
import type { FC } from 'react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

export const CTA: FC = () => {
  return (
    <section className="bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.8)),url('/img/dji-slider-4.webp')] bg-cover bg-fixed bg-center py-25">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 text-3xl font-bold text-white lg:text-4xl">
            Ready to Take Flight?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-blue-100">
            Browse our extensive collection of professional drones and find the
            perfect one for your next project.
          </p>
          <Button
            size="lg"
            variant="secondary"
            // onClick={() => onNavigate('drones')}
            className="bg-white px-8 py-3 text-blue-600 hover:bg-gray-50"
          >
            Start Browsing
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
