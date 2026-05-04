import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Star, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const packages = [
  {
    name: 'STARTER',
    price: '800',
    target: 'Best for: New businesses and startups',
    popular: false,
    features: [
      'Social media management (2 platforms)',
      '8 posts per month',
      'Basic graphic design',
      'Monthly performance report',
      'WhatsApp support'
    ]
  },
  {
    name: 'GROWTH',
    price: '1,800',
    target: 'Best for: Growing SMEs ready to scale',
    popular: true,
    features: [
      'Facebook & Instagram Ads management',
      'Ad spend up to GHS 2,000',
      '16 posts per month',
      'Monthly strategy call',
      'Lead generation funnel setup',
      'Detailed analytics report'
    ]
  },
  {
    name: 'PREMIUM',
    price: '3,500',
    target: 'Best for: Established businesses wanting dominance',
    popular: false,
    features: [
      'Google Ads + Meta Ads management',
      'Full social media management',
      'Website maintenance',
      'Email marketing setup',
      'AI chatbot integration',
      'Bi-weekly strategy sessions',
      'Custom CRM dashboard'
    ]
  },
  {
    name: 'ENTERPRISE',
    price: 'Custom',
    target: 'Best for: Large businesses and corporations',
    popular: false,
    features: [
      'Full-service digital marketing',
      'Dedicated account team',
      'Custom AI automation systems',
      'Advanced analytics & reporting',
      'PR & brand strategy',
      'Quarterly business review'
    ]
  }
];

const faqs = [
  { q: "Are there any hidden fees?", a: "No. Our pricing is completely transparent. The only variable is your actual ad spend paid directly to Meta/Google, which we will agree upon beforehand." },
  { q: "Do you require long-term contracts?", a: "We recommend a minimum 3-month commitment because real digital marketing growth takes time to optimize, but all our packages are billed month-to-month." },
  { q: "How long until I see ROI?", a: "For Lead Gen and Ads, clients often see results in the first 2-3 weeks. SEO and organic social growth typically take 60-90 days." },
  { q: "What happens during onboarding?", a: "Once you sign up, we schedule a 60-minute deep dive strategy session. Within 5 days, we launch your first campaigns or deliver initial assets." },
  { q: "Can I upgrade or downgrade?", a: "Absolutely. You can adjust your package tier at the start of any new billing month as your business needs evolve." }
];

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'quarterly'>('monthly');

  return (
    <div className="flex flex-col w-full pb-24">
      <section className="pt-32 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Simple, Transparent Pricing<br/>Built for Growth</h1>
        <p className="text-xl text-gray-400 font-medium">No hidden fees. No surprises. Just results.</p>
        
        <div className="mt-10 flex justify-center items-center gap-4">
          <span className={`font-bold ${billing === 'monthly' ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
          <button 
            onClick={() => setBilling(b => b === 'monthly' ? 'quarterly' : 'monthly')}
            className="w-16 h-8 bg-primary rounded-full relative flex items-center p-1 cursor-pointer"
          >
            <motion.div 
              className="w-6 h-6 bg-white rounded-full"
              animate={{ x: billing === 'monthly' ? 0 : 32 }}
            />
          </button>
          <span className={`font-bold flex items-center gap-2 ${billing === 'quarterly' ? 'text-white' : 'text-gray-500'}`}>
            Quarterly <span className="bg-accent text-black text-xs px-2 py-0.5 rounded-full font-bold">15% OFF</span>
          </span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((pkg, i) => {
            const isCustom = pkg.price === 'Custom';
            const numericPrice = isCustom ? 0 : Number(pkg.price.replace(',',''));
            const displayPrice = isCustom ? 'Custom' : billing === 'quarterly' ? Math.floor(numericPrice * 0.85).toLocaleString() : pkg.price;

            return (
               <div key={i} className={`relative flex flex-col bg-[#111] rounded-3xl p-8 border ${pkg.popular ? 'border-accent shadow-[0_0_30px_rgba(245,158,11,0.15)] transform md:-translate-y-4' : 'border-white/10'}`}>
                 {pkg.popular && (
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                     <Star size={12} fill="black" /> Most Popular
                   </div>
                 )}
                 <h3 className="text-xl font-bold font-heading text-white mb-2">{pkg.name}</h3>
                 <p className="text-sm text-gray-400 mb-6 pb-6 border-b border-white/10">{pkg.target}</p>
                 
                 <div className="mb-8">
                   <span className="text-4xl font-black">{isCustom ? '' : 'GHS '}</span>
                   <span className="text-5xl font-black">{displayPrice}</span>
                   {!isCustom && <span className="text-gray-400">/mo</span>}
                 </div>

                 <ul className="space-y-4 flex-1 mb-8">
                   {pkg.features.map((feat, idx) => (
                     <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                       <Check size={18} className="text-primary shrink-0" />
                       <span>{feat}</span>
                     </li>
                   ))}
                 </ul>

                 <Link 
                   to="/contact" 
                   className={`w-full py-4 rounded-xl font-bold text-center transition-colors ${pkg.popular ? 'bg-accent text-black hover:bg-amber-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
                 >
                   {isCustom ? 'Contact Us' : `Choose ${pkg.name}`}
                 </Link>
               </div>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 mt-32">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
             <details key={i} className="group bg-[#111] border border-white/10 rounded-xl overflow-hidden">
               <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg select-none">
                 <span>{faq.q}</span>
                 <HelpCircle size={20} className="text-accent group-open:text-primary" />
               </summary>
               <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
                 {faq.a}
               </div>
             </details>
          ))}
        </div>
      </section>
    </div>
  );
}
