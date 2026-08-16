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
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-24 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            Investment Plans
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-[#0F172A] mb-4 tracking-tight">
            Transparent Pricing <br className="hidden sm:block"/> Built for Measurable ROI
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-xl mx-auto">
            Zero hidden fees. Zero ambiguous retainers. Direct growth engineering.
          </p>
          
          <div className="mt-8 inline-flex items-center gap-3 bg-[#F8FAFC] border border-[#E2E8F0] p-1.5 rounded-2xl">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${billing === 'monthly' ? 'bg-[#006272] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F172A]'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBilling('quarterly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${billing === 'quarterly' ? 'bg-[#006272] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F172A]'}`}
            >
              Quarterly <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded-md ${billing === 'quarterly' ? 'bg-white/20 text-white' : 'bg-[#006272]/10 text-[#006272]'}`}>15% Off</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg, i) => {
            const isCustom = pkg.price === 'Custom';
            const numericPrice = isCustom ? 0 : Number(pkg.price.replace(',',''));
            const displayPrice = isCustom ? 'Custom' : billing === 'quarterly' ? Math.floor(numericPrice * 0.85).toLocaleString() : pkg.price;

            return (
               <div 
                 key={i} 
                 className={`relative flex flex-col bg-white rounded-3xl p-8 border transition-all duration-300 ${
                   pkg.popular 
                     ? 'border-2 border-[#006272] shadow-lg md:-translate-y-2' 
                     : 'border-[#E2E8F0] shadow-sm hover:border-[#006272]'
                 }`}
               >
                 {pkg.popular && (
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#006272] text-white px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                     <Star size={12} fill="white" /> Most Popular
                   </div>
                 )}
                 <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-1">{pkg.name}</h3>
                 <p className="text-xs text-slate-500 font-medium mb-6 pb-6 border-b border-[#E2E8F0] min-h-[44px]">{pkg.target}</p>
                 
                 <div className="mb-6">
                   <span className="text-2xl font-bold text-[#0F172A]">{isCustom ? '' : 'GHS '}</span>
                   <span className="text-4xl font-extrabold font-heading text-[#0F172A]">{displayPrice}</span>
                   {!isCustom && <span className="text-slate-500 text-xs font-semibold">/month</span>}
                 </div>

                 <ul className="space-y-3.5 flex-1 mb-8">
                   {pkg.features.map((feat, idx) => (
                     <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                       <Check size={16} className="text-[#006272] shrink-0 mt-0.5" />
                       <span>{feat}</span>
                     </li>
                   ))}
                 </ul>

                 <Link 
                   to="/contact" 
                   className={`w-full py-3.5 rounded-xl font-bold text-center text-sm transition-all shadow-xs ${
                     pkg.popular 
                       ? 'bg-[#006272] text-white hover:bg-[#004D59] shadow-sm hover:shadow-md' 
                       : 'border-2 border-[#006272] text-[#006272] hover:bg-[#006272]/10'
                   }`}
                 >
                   {isCustom ? 'Inquire For Enterprise' : `Choose ${pkg.name}`}
                 </Link>
               </div>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-heading font-extrabold text-[#0F172A]">Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm mt-2">Everything you need to know about our billing and agreements</p>
        </div>
        <div className="space-y-3.5">
          {faqs.map((faq, i) => (
             <details key={i} className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
               <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-base text-[#0F172A] select-none">
                 <span>{faq.q}</span>
                 <HelpCircle size={18} className="text-slate-400 group-open:text-[#006272] transition-colors" />
               </summary>
               <div className="p-6 pt-0 text-slate-600 text-sm leading-relaxed border-t border-[#E2E8F0]">
                 {faq.a}
               </div>
             </details>
          ))}
        </div>
      </section>
    </div>
  );
}
