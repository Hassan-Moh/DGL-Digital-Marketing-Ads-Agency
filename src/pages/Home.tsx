import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Target, Megaphone, Paintbrush, MonitorSmartphone, Bot, Users, LayoutDashboard, Briefcase, Star, MessageCircle, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const stats = [
  { label: 'Clients Served', value: '100+' },
  { label: 'Average ROI', value: '500%' },
  { label: 'Industries Served', value: '10+' },
  { label: 'Years Experience', value: '3+' },
  { label: 'Client Revenue', value: 'GHS 1M+' },
];

const services = [
  { icon: Megaphone, title: 'Facebook & Instagram Ads', desc: 'Targeted ad campaigns that convert.', link: '/services' },
  { icon: Target, title: 'Google Ads', desc: 'Capture high-intent buyers searching for you.', link: '/services' },
  { icon: MonitorSmartphone, title: 'Website Development', desc: 'Fast, high-converting digital real estate.', link: '/services' },
  { icon: Paintbrush, title: 'Branding & Graphic Design', desc: 'Brand identity that builds premium trust.', link: '/services' },
  { icon: Bot, title: 'AI Automation Systems', desc: 'Smart systems handling your follow-ups.', link: '/services' },
  { icon: Users, title: 'Social Media Marketing', desc: 'Community building that drives engagement.', link: '/services' },
  { icon: LayoutDashboard, title: 'Lead Generation Funnels', desc: 'Multi-step funnels attracting warm buyers.', link: '/services' },
  { icon: Briefcase, title: 'Business Consulting', desc: 'Strategic digital-first growth roadmaps.', link: '/services' },
];

const testimonials = [
  { quote: "DGL ran our Facebook ads and we got 40+ leads in the first week!", author: "Amina", role: "Restaurant Owner, Tamale" },
  { quote: "Our website was built in 3 days and already ranking on Google.", author: "Kofi", role: "Real Estate Developer, Accra" },
  { quote: "The AI automation DGL set up saves us 5 hours every week.", author: "Ibrahim", role: "Hotel Manager, Tamale" },
  { quote: "Best investment I made for my business. DGL tripled our online sales.", author: "Abena", role: "E-commerce Brand, Accra" },
  { quote: "Professional, fast, and results-focused. Highly recommend DGL.", author: "Emmanuel", role: "Tech Startup Founder, Ghana" },
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-bg via-[#160429] to-black pt-20 pb-24">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[120px] mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-[0%] -right-[10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] mix-blend-screen pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight leading-tight">
              Grow Your Business <br className="hidden md:block"/> Online with <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#FFD700]">DGL</span>
            </h1>
            <p className="text-xl md:text-2xl text-accent font-medium mb-4">
              We help businesses generate leads, boost sales, and dominate online.
            </p>
            <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Ghana's leading digital marketing agency helping SMEs, restaurants, hotels, and brands get more customers, more visibility, and more revenue.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
          >
            <Link to="/services" className="w-full sm:w-auto bg-primary hover:bg-purple-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(107,33,168,0.5)]">
              Get Started
            </Link>
            <a href="https://wa.me/233541853579" className="w-full sm:w-auto bg-accent hover:bg-amber-400 text-black px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2">
              <MessageCircle size={20} /> WhatsApp Us
            </a>
            <Link to="/free-audit" className="w-full sm:w-auto border border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full font-bold transition-all">
              Book Free Consultation
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="mt-12 flex flex-wrap justify-center gap-4 text-sm md:text-base font-medium text-gray-300"
          >
            <span className="flex items-center gap-1"><CheckCircle size={16} className="text-accent" /> 100+ Businesses Served</span>
            <span className="flex items-center gap-1"><CheckCircle size={16} className="text-accent" /> Proven Results</span>
            <span className="flex items-center gap-1"><CheckCircle size={16} className="text-accent" /> Ghana-Based Team</span>
          </motion.div>
        </div>
      </section>

      {/* Feature Pills Marquee */}
      <div className="bg-white text-black py-4 border-y border-gray-200 overflow-hidden relative">
        <div className="flex space-x-8 animate-[scrolling_20s_linear_infinite] whitespace-nowrap px-4 font-heading font-bold uppercase text-sm tracking-wider">
          <span className="flex items-center gap-2 text-primary">🎯 Lead Generation</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">📢 Ads Management</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">🎨 Branding</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">💻 Website Creation</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">🤖 AI Automation</span>
          {/* Duplicate for seamless scrolling */}
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">🎯 Lead Generation</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">📢 Ads Management</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">🎨 Branding</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">💻 Website Creation</span>
          <span>•</span>
          <span className="flex items-center gap-2 text-primary">🤖 AI Automation</span>
        </div>
        <style dangerouslySetInnerHTML={{__html: `\n          @keyframes scrolling {\n            0% { transform: translateX(0); }\n            100% { transform: translateX(-50%); }\n          }\n        `}} />
      </div>

      {/* Stats Section */}
      <section className="bg-dark py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="text-4xl md:text-5xl font-heading font-extrabold text-accent">{stat.value}</div>
              <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white text-black py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Everything You Need to Grow Online</h2>
            <p className="text-lg text-gray-600">DGL delivers the full digital ecosystem your business needs</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Link to={service.link} key={idx} className="group flex flex-col p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-accent hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 bg-purple-100 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 flex-1">{service.desc}</p>
                  <span className="text-primary font-semibold flex items-center gap-2 group-hover:text-accent transition-colors">
                    Learn More <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose DGL */}
      <section className="bg-dark py-24 px-4 relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary-bg/50 skew-x-12 origin-top transform -translate-x-1/2 -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center">Why Businesses Choose DGL</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { title: "Results-Driven", desc: "We measure success by your business growth, not vanity metrics." },
              { title: "Ghana-Based Experts", desc: "We understand the local market, culture, and consumer behavior." },
              { title: "Full-Service Agency", desc: "From ads to automation — one agency handles everything." },
              { title: "Fast Execution", desc: "We launch campaigns fast and optimize continuously." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start bg-[#111] p-8 rounded-2xl border border-white/5">
                <div className="bg-accent/20 text-accent p-3 rounded-full shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-heading mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-gradient-to-b from-primary to-secondary-bg">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16">What Our Clients Say</h2>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 md:p-16 rounded-3xl min-h-[300px] flex flex-col justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex justify-center mb-6 text-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                  </div>
                  <p className="text-xl md:text-3xl font-medium leading-relaxed mb-8 italic">
                    "{testimonials[activeTestimonial].quote}"
                  </p>
                  <div>
                    <h4 className="font-bold text-lg">{testimonials[activeTestimonial].author}</h4>
                    <p className="text-gray-300">{testimonials[activeTestimonial].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${activeTestimonial === idx ? 'bg-accent w-10' : 'bg-white/30'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet */}
      <section className="bg-accent text-black py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">Get a FREE Digital Marketing Audit</h2>
          <p className="text-xl mb-10 font-medium max-w-2xl mx-auto">
            Discover exactly what's stopping your business from getting more customers online. Our experts will audit your digital presence and give you a custom growth roadmap — completely FREE.
          </p>
          <Link to="/free-audit" className="bg-black text-white hover:bg-gray-900 px-10 py-5 rounded-full font-bold text-lg transition-transform hover:scale-105 inline-block shadow-2xl">
            Claim Your Free Audit
          </Link>
        </div>
      </section>
    </div>
  );
}
