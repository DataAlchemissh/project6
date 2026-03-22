import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Stars, Hash, Home, Globe, BookOpen, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Stars },
    { name: 'Services', path: '/services', icon: Hash },
    { name: 'Destinations', path: '/destinations', icon: Globe },
    { name: 'Blog', path: '/blog', icon: BookOpen },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Stars className="w-8 h-8 text-[#D4AF37]" />
            <span className="text-2xl font-bold tracking-tighter text-white uppercase">
              DHARAM <span className="text-[#D4AF37]">ASTRO GURU</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-[#D4AF37]",
                    isActive ? "text-[#D4AF37]" : "text-white/70"
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="bg-[#D4AF37] text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-[#B8962E] transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center space-x-3 px-3 py-4 rounded-lg text-base font-medium transition-colors",
                      isActive ? "bg-[#D4AF37]/10 text-[#D4AF37]" : "text-white/70 hover:bg-white/5"
                    )
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-[#D4AF37] text-black text-center px-6 py-4 rounded-lg text-base font-bold"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Stars className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-2xl font-bold tracking-tighter text-white uppercase">
                DHARAM <span className="text-[#D4AF37]">ASTRO GURU</span>
              </span>
            </Link>
            <p className="text-white/50 max-w-md leading-relaxed">
              Premium Astrology, Numerology, and Vastu consultation services by Dharam Singh. 
              Transform your destiny with divine guidance.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-white/50 hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-white/50 hover:text-[#D4AF37] transition-colors">Services</Link></li>
              <li><Link to="/blog" className="text-white/50 hover:text-[#D4AF37] transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-white/50 hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-white/50">
              <li>consult@dharmastroguru.in</li>
              <li>+91 98765 43210</li>
              <li>New Delhi, India (Global Virtual Support)</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Dharam Astro Guru. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="https://instagram.com/dharmastroguru" className="text-white/30 hover:text-[#D4AF37] transition-colors">Instagram</a>
            <a href="https://youtube.com/dharmastroguru" className="text-white/30 hover:text-[#D4AF37] transition-colors">YouTube</a>
            <a href="https://facebook.com/dharmastroguru" className="text-white/30 hover:text-[#D4AF37] transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
