import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Handshake } from 'lucide-react';

const values = [
  { icon: Target, title: 'Transparency', desc: 'We show you real numbers. Always. No vanity metrics.' },
  { icon: Lightbulb, title: 'Results', desc: 'We don\'t celebrate activity. We celebrate your growth.' },
  { icon: Users, title: 'Innovation', desc: 'We use the latest AI tools and marketing tech.' },
  { icon: Handshake, title: 'Partnership', desc: 'Your success is our success. We built it that way.' },
];

export default function About() {
  return (
    <div className="flex flex-col w-full pb-24">
      <section className="bg-primary/20 pt-32 pb-24 px-4 text-center border-b border-primary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary-bg/90 mix-blend-multiply z-0"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">We Exist to Grow Ghanaian Businesses Online</h1>
          <p className="text-xl text-gray-300 font-medium">Digital visibility shouldn't be a luxury. It's a necessity.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-20 text-center md:text-left space-y-20">
        <div>
          <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Our Story</h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
            "DGL Digital Marketing & Ads Agency was born out of a simple observation: too many great Ghanaian businesses were invisible online. Talented entrepreneurs, hard-working restaurant owners, ambitious hotel managers — all struggling to get the customers they deserved simply because they lacked the right digital tools and strategy. <strong className="text-white font-medium">DGL was built to change that.</strong>"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-[#111] p-10 rounded-3xl border border-white/5 shadow-xl">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Our Mission</h2>
            <p className="text-xl text-white font-medium leading-relaxed">
              To empower every Ghanaian business with world-class digital marketing strategies that generate real, measurable growth.
            </p>
          </div>
          <div className="bg-[#111] p-10 rounded-3xl border border-white/5 shadow-xl">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Our Vision</h2>
            <p className="text-xl text-white font-medium leading-relaxed">
              To become Ghana's most trusted and results-driven digital marketing agency, known for turning local businesses into dominant online brands.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mt-24">
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-12 text-center">Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-black border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center group"
              >
                <div className="bg-primary/20 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-6">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
                <p className="text-gray-400">{val.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="bg-secondary-bg py-24 px-4 mt-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Why DGL is Different</h2>
            <ul className="space-y-6">
              {[
                "Deep knowledge of the Ghanaian digital landscape",
                "End-to-end services (no need for multiple agencies)",
                "AI-powered tools for faster, smarter results",
                "Dedicated account management",
                "Transparent reporting and monthly ROI reviews"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-gray-200 bg-[#111] p-4 rounded-xl border border-white/5">
                  <span className="bg-accent/20 text-accent p-2 rounded-full shrink-0"><Target size={20}/></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full h-full min-h-[400px] bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden flex items-center justify-center">
             {/* Placeholder for team/agency visual */}
             <div className="absolute inset-0 bg-[#0A0A0A]/50 mix-blend-overlay"></div>
             <p className="relative z-10 text-2xl font-bold font-heading text-white/50">Growth Architecture Visual</p>
          </div>
        </div>
      </section>
    </div>
  );
}
