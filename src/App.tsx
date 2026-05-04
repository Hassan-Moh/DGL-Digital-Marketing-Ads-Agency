/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Phone, ArrowRight, ShieldCheck, Star, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Results from './pages/Results';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import FreeAudit from './pages/FreeAudit';

// --- Shared Components ---

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/233541853579"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse group"
    title="Chat with us"
  >
    <MessageCircle className="w-8 h-8 text-white" />
    <span className="absolute -top-10 right-0 bg-white text-black text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">
      Chat with us on WhatsApp
    </span>
  </a>
);

const AnnouncementBar = () => (
  <div className="bg-primary text-white text-center py-2 px-4 shadow-md font-medium text-sm flex items-center justify-center gap-2 relative z-50">
    <span>🎁 FREE Digital Marketing Audit — Limited Spots Available</span>
    <Link to="/free-audit" className="font-bold underline hover:text-accent transition-colors flex items-center gap-1">
      Claim Yours Today <ArrowRight size={14} />
    </Link>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Results', path: '/results' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md pb-4 pt-4 border-b border-white/10' : 'bg-transparent pt-6 pb-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-heading font-bold text-white tracking-tight">
          <span className="text-primary">DGL</span>
          <span className="text-xl">Agency</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-accent ${location.pathname === link.path ? 'text-accent' : 'text-gray-300'}`}
            >
              {link.name}
            </Link>
          ))}
          <a href="https://wa.me/233541853579" className="bg-accent hover:bg-amber-400 text-black px-5 py-2.5 rounded-full font-bold transition-transform hover:scale-105 flex items-center gap-2">
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
           <motion.div 
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             exit={{ opacity: 0, height: 0 }}
             className="md:hidden bg-secondary-bg border-t border-white/10 mt-4 overflow-hidden"
           >
             <div className="flex flex-col px-4 py-6 gap-4">
               {navLinks.map(link => (
                 <Link 
                   key={link.name} 
                   to={link.path}
                   onClick={() => setMobileMenuOpen(false)}
                   className="text-lg font-medium text-white hover:text-accent block"
                 >
                   {link.name}
                 </Link>
               ))}
               <a href="https://wa.me/233541853579" className="bg-accent text-black px-5 py-3 rounded-md font-bold text-center flex justify-center items-center gap-2 mt-4">
                 <MessageCircle size={20} /> WhatsApp Us Now
               </a>
             </div>
           </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-secondary-bg border-t border-white/10 pt-16 pb-8 text-sm text-gray-400">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-16">
        <div className="space-y-4">
          <Link to="/" className="text-2xl font-heading font-bold text-white tracking-tight flex items-center gap-2">
            <span className="text-primary">DGL</span>
            <span className="text-xl">Agency</span>
          </Link>
          <p>Grow Your Business Online with DGL Digital Marketing</p>
          <p className="font-medium text-gray-300">Made in Ghana 🇬🇭</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading">Quick Links</h4>
          <ul className="space-y-2 flex flex-col">
            <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
            <Link to="/results" className="hover:text-accent transition-colors">Results & Case Studies</Link>
            <Link to="/pricing" className="hover:text-accent transition-colors">Pricing</Link>
            <Link to="/blog" className="hover:text-accent transition-colors">Blog</Link>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading">Services</h4>
          <ul className="space-y-2 flex flex-col">
            <Link to="/services" className="hover:text-accent transition-colors">Facebook & Google Ads</Link>
            <Link to="/services" className="hover:text-accent transition-colors">Website Development</Link>
            <Link to="/services" className="hover:text-accent transition-colors">Branding & Design</Link>
            <Link to="/services" className="hover:text-accent transition-colors">AI Automation</Link>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading">Contact</h4>
          <div className="space-y-2">
            <p className="flex items-center gap-2"><Phone size={16}/> 054 185 3579</p>
            <p className="flex items-center gap-2"><Phone size={16}/> 024 699 5737</p>
            <p className="text-accent underline leading-relaxed pb-1">hello@dgldigital.com</p>
            <p>Tamale & Accra, Ghana</p>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} DGL Digital Marketing & Ads Agency. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-dark text-white font-sans selection:bg-primary selection:text-white">
        <AnnouncementBar />
        <Navbar />
        
        <main className="flex-1 flex flex-col w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/results" element={<Results />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/free-audit" element={<FreeAudit />} />
            {/* 404 Fallback */}
            <Route path="*" element={<div className="p-20 text-center"><h1 className="text-4xl text-accent font-bold">404 Not Found</h1><p className="mt-4">The page you are looking for does not exist.</p></div>} />
          </Routes>
        </main>
        
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}