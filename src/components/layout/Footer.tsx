import { Drone, Facebook, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 py-7 text-white transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary rounded-lg p-1.5">
                <Drone className="h-7 w-7 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">SkyRent</span>
            </div>
            <p className="text-sm text-slate-400">
              Professional drone rentals made simple. Access cutting-edge
              technology without the commitment.
            </p>
            <div className="flex space-x-4">
              <button className="text-slate-400 transition-colors hover:text-white">
                <Facebook />
              </button>
              <button className="text-slate-400 transition-colors hover:text-white">
                <span className="sr-only">Twitter</span>
                <Instagram />
              </button>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href="/drones"
                  className="transition-colors hover:text-white"
                >
                  Drone Rentals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Training Programs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Technical Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Insurance Coverage
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href="/company"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/company"
                  className="transition-colors hover:text-white"
                >
                  Locations
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Press
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between border-t border-slate-800 pt-6 md:flex-row">
          <p className="text-sm text-slate-400">
            © 2025 SkyRent. All rights reserved.
          </p>
          <div className="mt-4 flex space-x-6 text-sm text-slate-400 md:mt-0">
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              Terms of Use
            </a>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
