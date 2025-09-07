import { motion } from 'motion/react';
import type { FC } from 'react';

const stats = [
  { number: '20+', label: 'Drones Available' },
  { number: '5+', label: 'Locations' },
  { number: '500+', label: 'Happy Customers' },
  { number: '99%', label: 'Uptime' },
];

export const Stats: FC = () => {
  return (
    <section className="bg-gray-900 py-16 text-white transition-colors duration-300 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="mb-2 text-3xl font-bold text-blue-400 lg:text-4xl">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
