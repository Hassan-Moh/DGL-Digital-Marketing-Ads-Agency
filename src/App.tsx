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
    className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#006272] hover:bg-[#004D59] text-white rounded-full shadow-xl hover:scale-105 transition-all duration-300 group"
    title="Chat with us"
  >
    <MessageCircle className="w-7 h-7 text-white" />
    <span className="absolute -top-10 right-0 bg-[#0F172A] text-white text-xs px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">
      Chat with us on WhatsApp
    </span>
  </a>
);

const AnnouncementBar = () => (
  <div className="bg-[#006272] text-white text-center py-2.5 px-4 shadow-sm font-medium text-sm flex items-center justify-center gap-2 relative z-50">
    <span className="font-semibold">FREE Digital Marketing Audit</span>
    <span className="hidden sm:inline text-teal-100">— Limited monthly spots available</span>
    <Link to="/free-audit" className="ml-2 font-bold underline text-white hover:text-teal-100 transition-colors flex items-center gap-1">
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
    <header className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm border-b border-[#E2E8F0]' : 'bg-white/90 backdrop-blur-sm py-4 border-b border-[#E2E8F0]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-heading font-extrabold text-[#0F172A] tracking-tight">
          <span className="text-[#006272]">DGL</span>
          <span className="text-[#0F172A]">Agency</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-[#006272] ${location.pathname === link.path ? 'text-[#006272]' : 'text-slate-600'}`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/233541853579" 
            className="bg-[#006272] hover:bg-[#004D59] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2 text-sm"
          >
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-[#0F172A] p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-slate-100" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
           <motion.div 
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             exit={{ opacity: 0, height: 0 }}
             className="md:hidden bg-white border-t border-[#E2E8F0] mt-3 overflow-hidden shadow-lg"
           >
             <div className="flex flex-col px-6 py-6 gap-4">
               {navLinks.map(link => (
                 <Link 
                   key={link.name} 
                   to={link.path}
                   onClick={() => setMobileMenuOpen(false)}
                   className={`text-base font-semibold py-1.5 border-b border-slate-100 ${location.pathname === link.path ? 'text-[#006272]' : 'text-[#0F172A] hover:text-[#006272]'}`}
                 >
                   {link.name}
                 </Link>
               ))}
               <a 
                 href="https://wa.me/233541853579" 
                 className="bg-[#006272] hover:bg-[#004D59] text-white px-5 py-3 rounded-xl font-bold text-center flex justify-center items-center gap-2 mt-2 shadow-sm"
               >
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
  <footer className="bg-[#0F172A] border-t border-slate-800 pt-16 pb-8 text-sm text-slate-400">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-16">
        <div className="space-y-4">
          <Link to="/" className="text-2xl font-heading font-extrabold text-white tracking-tight flex items-center gap-2">
            <span className="text-[#006272] bg-teal-950 px-2 py-0.5 rounded-lg border border-[#006272]/30">DGL</span>
            <span className="text-xl">Agency</span>
          </Link>
          <p className="text-slate-400 leading-relaxed">Grow Your Business Online with DGL Digital Marketing & Ads Agency.</p>
          <p className="font-semibold text-slate-300">Made in Ghana 🇬🇭</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading text-base">Quick Links</h4>
          <ul className="space-y-2.5 flex flex-col">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/results" className="hover:text-white transition-colors">Results & Case Studies</Link>
            <Link to="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link>
            <Link to="/blog" className="hover:text-white transition-colors">Growth Insights</Link>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading text-base">Services</h4>
          <ul className="space-y-2.5 flex flex-col">
            <Link to="/services" className="hover:text-white transition-colors">Facebook & Google Ads</Link>
            <Link to="/services" className="hover:text-white transition-colors">Website Development</Link>
            <Link to="/services" className="hover:text-white transition-colors">Branding & Design</Link>
            <Link to="/services" className="hover:text-white transition-colors">AI Automation</Link>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading text-base">Contact</h4>
          <div className="space-y-2.5">
            <p className="flex items-center gap-2 text-slate-300"><Phone size={16} className="text-[#006272]"/> 054 185 3579</p>
            <p className="flex items-center gap-2 text-slate-300"><Phone size={16} className="text-[#006272]"/> 024 699 5737</p>
            <p className="text-teal-400 font-medium pb-1">hello@dgldigital.com</p>
            <p className="text-slate-400">Tamale & Accra, Ghana</p>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} DGL Digital Marketing & Ads Agency. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300 transition-colors">Facebook</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Instagram</a>
          <a href="#" className="hover:text-slate-300 transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#006272] selection:text-white">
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
            <Route path="*" element={<div className="p-20 text-center bg-white m-8 rounded-2xl border border-[#E2E8F0] shadow-sm"><h1 className="text-4xl text-[#006272] font-bold font-heading">404 Not Found</h1><p className="mt-4 text-slate-600">The page you are looking for does not exist.</p><Link to="/" className="inline-block mt-6 bg-[#006272] text-white px-6 py-3 rounded-xl font-bold">Back to Home</Link></div>} />
          </Routes>
        </main>
        
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}