import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import type { FC } from 'react';
import { HeroSlider } from './HeroSlider';
import { Button } from './ui/button';

export const Hero: FC = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
      <div className="via-background to-muted dark:via-background dark:to-muted absolute inset-0 bg-gradient-to-br from-blue-50 dark:from-blue-950/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-foreground mb-6 text-4xl font-bold md:text-5xl lg:text-6xl"
            >
              Rent Professional
              <span className="text-blue-600"> Drones</span>
              <br />
              On Demand
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-muted-foreground mx-auto mb-8 max-w-lg text-lg lg:mx-0"
            >
              Access the latest drone technology without the commitment. Perfect
              for photography, surveying, inspections, and more.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button
                size="lg"
                // onClick={() => onNavigate('drones')}
                className="bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
              >
                Browse Drones
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <HeroSlider />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
