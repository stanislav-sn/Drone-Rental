import { useState, type FC } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Drone } from 'lucide-react';
import { Button } from '../ui/button';

const navigation = [
  { name: 'Home', id: 'home' },
  { name: 'Drones', id: 'drones' },
  { name: 'Company', id: 'company' },
];

export const Header: FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 right-0 left-0 z-50 border-b border-gray-200 bg-white/50 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex cursor-pointer items-center space-x-2"
            // onClick={() => onNavigate('home')}
          >
            <div className="bg-primary rounded-lg p-1.5">
              <Drone className="h-7 w-7 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">SkyRent</span>
          </motion.div>

          <nav className="hidden space-x-8 md:flex">
            {navigation.map((item) => (
              <motion.button
                key={item.id}
                className="relative px-3 py-2 text-sm text-gray-600 transition-colors hover:text-gray-900"
                // onClick={() => onNavigate(item.id)}
                // className={`relative px-3 py-2 text-sm transition-colors ${
                //   currentPage === item.id ?
                //     'text-primary'
                //   : 'text-gray-600 hover:text-gray-900'
                // }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
                {/* {currentPage === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="bg-primary absolute right-0 -bottom-1 left-0 h-0.5"
                  />
                )} */}
              </motion.button>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Button
              // onClick={() => onNavigate('drones')}
              className="blue-700 hover:bg-primary/90"
            >
              Rent Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ?
                <X className="h-6 w-6" />
              : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.nav
          className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}
          initial="closed"
          animate={isMobileMenuOpen ? 'open' : 'closed'}
          variants={{
            open: {
              opacity: 1,
              height: 'auto',
            },
            closed: {
              opacity: 0,
              height: 0,
            },
          }}
        >
          <div className="space-y-1 pb-4">
            {navigation.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => {
                  // onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                // className={`block w-full px-3 py-2 text-left text-base transition-colors ${
                //   currentPage === item.id ?
                //     'text-primary bg-gray-50'
                //   : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                // }`}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.button>
            ))}
            <div className="px-3 pt-2">
              {/* <Button
                onClick={() => {
                  // onNavigate('drones');
                  setIsMobileMenuOpen(false);
                }}
                className="bg-primary hover:bg-primary/90 w-full"
              >
                Rent Now
              </Button> */}
            </div>
          </div>
        </motion.nav>
      </div>
    </motion.header>
  );
};
