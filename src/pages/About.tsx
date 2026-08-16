import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Handshake, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  { icon: Target, title: 'Transparency', desc: 'We report real conversion figures and measurable ROI. No vanity metrics or inflated impressions.' },
  { icon: Lightbulb, title: 'Results-First', desc: 'We don\'t celebrate mere activity. We celebrate verified revenue growth and closed leads.' },
  { icon: Users, title: 'Modern Tech Stack', desc: 'We leverage AI automation, precision tracking, and conversion funnels to maximize output.' },
  { icon: Handshake, title: 'True Partnership', desc: 'Your sustainable business scale is our primary benchmark. We operate as an extension of your team.' },
];

export default function About() {
  return (
    <div className="flex flex-col w-full pb-24">
      {/* Hero Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-24 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            About DGL Agency
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-[#0F172A] mb-6 tracking-tight">
            We Exist to Scale <span className="text-[#006272]">Ghanaian Enterprises</span> Online
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Digital dominance should not be complicated. We build the infrastructure, manage the ads, and optimize the funnels so your business leads the market.
          </p>
        </div>
      </section>

      {/* Story & Foundation */}
      <section className="max-w-5xl mx-auto px-4 mt-16 space-y-16">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-[#E2E8F0] shadow-sm">
          <h2 className="text-xs font-bold text-[#006272] uppercase tracking-widest mb-4">Our Origin & Vision</h2>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-normal">
            "DGL Digital Marketing & Ads Agency was born out of a clear market need: ambitious Ghanaian businesses were remaining invisible online despite providing remarkable services. Talented founders, established restaurants, expanding hotels, and retail brands — all losing market share simply from lacking systematic digital acquisition systems. <strong className="text-[#0F172A] font-bold">DGL was engineered to solve that gap with verifiable marketing science.</strong>"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 md:p-10 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <h2 className="text-xs font-bold text-[#006272] uppercase tracking-widest mb-3">Our Mission</h2>
            <p className="text-lg text-[#0F172A] font-medium leading-relaxed">
              To equip every ambitious Ghanaian business with data-backed digital marketing strategies and AI systems that generate consistent, scalable revenue.
            </p>
          </div>
          <div className="bg-white p-8 md:p-10 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <h2 className="text-xs font-bold text-[#006272] uppercase tracking-widest mb-3">Our Vision</h2>
            <p className="text-lg text-[#0F172A] font-medium leading-relaxed">
              To stand as West Africa's benchmark growth and advertising agency, recognized for converting local SMEs into market-dominating brands.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-[#0F172A]">Our Operating Principles</h2>
          <p className="text-slate-600 text-sm mt-2">The core standards guiding every campaign and client engagement</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div 
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white border border-[#E2E8F0] p-8 rounded-2xl flex flex-col items-center text-center shadow-sm hover:border-[#006272] transition-colors"
              >
                <div className="bg-[#006272]/10 p-4 rounded-xl text-[#006272] mb-6">
                  <Icon size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] font-heading mb-2">{val.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Why DGL is Different */}
      <section className="bg-[#F8FAFC] py-20 px-4 mt-24 border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-[#0F172A]">
              Why DGL Delivers Superior Results
            </h2>
            <ul className="space-y-3.5">
              {[
                "Deep analytical mastery of the Ghanaian consumer landscape",
                "Full-stack execution eliminating fragmented multi-vendor overhead",
                "AI-driven lead automation saving hours of manual sales follow-up",
                "Dedicated growth strategists with weekly KPI monitoring",
                "Strict transparent dashboard reporting and monthly ROI reviews"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-base text-slate-800 bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs">
                  <span className="bg-[#006272]/10 text-[#006272] p-2 rounded-lg shrink-0"><CheckCircle2 size={18}/></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full bg-white p-8 md:p-12 rounded-3xl border border-[#E2E8F0] shadow-md flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="text-[#006272]" size={32} />
              <div>
                <h3 className="font-bold text-lg text-[#0F172A]">The DGL Guarantee</h3>
                <p className="text-xs text-slate-500">Security, Transparency & Accountability</p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm mb-8">
              We operate under a strict accountability framework. Every ad cedi spent is tracked, every conversion is verified, and our strategic team works alongside your sales staff to ensure incoming inquiries convert to paid customers.
            </p>
            <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="text-center sm:text-left">
                <span className="text-2xl font-black text-[#006272]">100%</span>
                <p className="text-xs text-slate-500 font-semibold">Data-Driven Execution</p>
              </div>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-[#006272] hover:bg-[#004D59] text-white px-6 py-3 rounded-xl font-bold text-sm text-center transition-all shadow-sm"
              >
                Work With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
