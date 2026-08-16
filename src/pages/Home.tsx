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
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] pt-16 pb-20 border-b border-[#E2E8F0]">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#006272_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="absolute -top-[10%] -left-[10%] w-[45%] h-[45%] rounded-full bg-[#006272]/5 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[0%] -right-[10%] w-[35%] h-[35%] rounded-full bg-[#006272]/8 blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#006272]/10 border border-[#006272]/20 text-[#006272] text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-[#006272] animate-pulse"></span>
              Leading Digital Growth Agency in Ghana
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-heading text-[#0F172A] mb-6 tracking-tight leading-[1.1]">
              Grow Your Business <br className="hidden md:block"/> Online with <span className="text-[#006272]">DGL Agency</span>
            </h1>
            <p className="text-lg md:text-2xl text-[#006272] font-semibold mb-4">
              We help businesses generate leads, boost sales, and dominate online.
            </p>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Ghana's premier digital marketing agency helping SMEs, restaurants, hotels, and brands acquire verified customers, elevate visibility, and drive scalable revenue.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
          >
            <Link to="/services" className="w-full sm:w-auto bg-[#006272] hover:bg-[#004D59] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg text-center">
              Explore Services
            </Link>
            <a href="https://wa.me/233541853579" className="w-full sm:w-auto border-2 border-[#006272] text-[#006272] hover:bg-[#006272]/10 px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
              <MessageCircle size={20} /> WhatsApp Us
            </a>
            <Link to="/free-audit" className="w-full sm:w-auto bg-white border border-[#E2E8F0] hover:bg-slate-50 text-[#0F172A] px-8 py-4 rounded-xl font-bold transition-all shadow-sm text-center">
              Book Free Audit
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-semibold text-slate-600"
          >
            <span className="flex items-center gap-1.5"><CheckCircle size={18} className="text-[#006272]" /> 100+ Businesses Served</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={18} className="text-[#006272]" /> Proven 500% Avg ROI</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={18} className="text-[#006272]" /> Tamale & Accra Team</span>
          </motion.div>
        </div>
      </section>

      {/* Feature Pills Marquee */}
      <div className="bg-white text-[#0F172A] py-4 border-b border-[#E2E8F0] overflow-hidden relative shadow-xs">
        <div className="flex space-x-8 animate-[scrolling_25s_linear_infinite] whitespace-nowrap px-4 font-heading font-bold uppercase text-xs sm:text-sm tracking-wider">
          <span className="flex items-center gap-2 text-[#006272]">🎯 Targeted Lead Generation</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">📢 Meta & Google Ads</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">🎨 Premium Brand Identity</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">💻 Modern Web Development</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">🤖 AI Automation Systems</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">🎯 Targeted Lead Generation</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">📢 Meta & Google Ads</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">🎨 Premium Brand Identity</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">💻 Modern Web Development</span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-2 text-[#006272]">🤖 AI Automation Systems</span>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scrolling {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}} />
      </div>

      {/* Stats Section */}
      <section className="bg-white py-16 px-4 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col gap-1.5 p-4 rounded-xl"
            >
              <div className="text-3xl md:text-5xl font-heading font-extrabold text-[#006272]">{stat.value}</div>
              <div className="text-xs md:text-sm text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#F8FAFC] py-24 px-4 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#0F172A] mb-4">
              Everything You Need to <span className="text-[#006272]">Grow Online</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600">
              DGL delivers the full digital ecosystem engineered to capture demand and scale your operations
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Link 
                  to={service.link} 
                  key={idx} 
                  className="group flex flex-col p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:shadow-md hover:border-[#006272] transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#006272]/10 text-[#006272] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#006272] group-hover:text-white transition-colors duration-200">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-[#0F172A] mb-2">{service.title}</h3>
                  <p className="text-slate-600 text-sm mb-6 flex-1 leading-relaxed">{service.desc}</p>
                  <span className="text-[#006272] font-bold text-sm flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    Learn More <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose DGL */}
      <section className="bg-white py-24 px-4 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#0F172A] mb-4">
              Why Businesses Choose <span className="text-[#006272]">DGL Agency</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600">Enterprise precision, local Ghanaian market expertise, and continuous optimization</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Results-Driven", desc: "We measure success by net business growth and revenue, not superficial vanity metrics." },
              { title: "Ghana-Based Experts", desc: "We understand local consumer nuances, payment systems, and regional market behaviors." },
              { title: "Full-Service Agency", desc: "From multi-channel ads to automated AI funnels — one unified partner handles it all." },
              { title: "Fast Execution", desc: "We launch verified campaigns in days, running continuous A/B tests to maximize ROI." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-5 items-start bg-[#F8FAFC] p-8 rounded-2xl border border-[#E2E8F0] shadow-xs">
                <div className="bg-[#006272]/10 text-[#006272] p-3 rounded-xl shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            Client Success
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#0F172A] mb-12">
            What Our Clients Say
          </h2>
          
          <div className="relative">
            <div className="bg-white border border-[#E2E8F0] p-10 md:p-14 rounded-3xl min-h-[280px] flex flex-col justify-center relative shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-center mb-5 text-[#006272]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={22} fill="currentColor" />)}
                  </div>
                  <p className="text-xl md:text-2xl font-medium text-[#0F172A] leading-relaxed mb-6 italic">
                    "{testimonials[activeTestimonial].quote}"
                  </p>
                  <div>
                    <h4 className="font-bold text-lg text-[#0F172A] font-heading">{testimonials[activeTestimonial].author}</h4>
                    <p className="text-slate-500 text-sm">{testimonials[activeTestimonial].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="flex justify-center gap-2.5 mt-8">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Testimonial slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${activeTestimonial === idx ? 'bg-[#006272] w-8' : 'bg-slate-300 w-2.5 hover:bg-slate-400'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet / High Visibility CTA Banner */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-[#006272] text-white py-16 px-8 sm:px-12 rounded-3xl shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <span className="inline-block bg-white/15 text-white border border-white/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              100% Free Consultation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">
              Get a FREE Digital Marketing Audit
            </h2>
            <p className="text-base sm:text-xl text-teal-50 mb-10 font-normal max-w-2xl mx-auto leading-relaxed">
              Discover exactly what is limiting your digital lead generation. Our specialists will audit your search and social footprint with an actionable growth roadmap — completely FREE.
            </p>
            <Link 
              to="/free-audit" 
              className="bg-white text-[#006272] hover:bg-teal-50 px-10 py-4 rounded-xl font-extrabold text-base sm:text-lg transition-all inline-block shadow-lg hover:shadow-xl hover:scale-105"
            >
              Claim Your Free Audit Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
