import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, Users, ShoppingCart, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

const caseStudies = [
  {
    industry: 'Food & Beverage',
    client: 'Restaurant in Tamale',
    icon: Users,
    challenge: 'No online presence, foot traffic declining rapidly amidst new competition.',
    solution: 'Facebook Ads + High-quality Instagram content strategy emphasizing visual appeal of dishes.',
    results: [
      '200% increase in table reservations',
      '1,500 new page followers in 30 days',
      'GHS 8,000 in new revenue generated directly via social'
    ],
    highlight: '200% More Bookings',
  },
  {
    industry: 'Real Estate',
    client: 'Developer in Accra',
    icon: Building,
    challenge: 'Properties sitting unsold for months despite prime locations.',
    solution: 'Google Ads capturing search intent + Dedicated Lead Generation Funnel to capture details.',
    results: [
      '87 qualified leads captured in 45 days',
      '3 luxury properties sold directly from ad traffic',
      'GHS 120,000 in closed deals attributed to campaign'
    ],
    highlight: '87 Qualified Leads',
  },
  {
    industry: 'Hospitality',
    client: 'Hotel in Tamale',
    icon: Building,
    challenge: 'Scraping by on low booking rates, entirely reliant on non-digital word of mouth.',
    solution: 'Full SEO-optimized website build + Google Ads + Social Media awareness push.',
    results: [
      'Website completed and launched in 5 days',
      '60% increase in direct (commission-free) bookings',
      'First page Google ranking achieved in 2 weeks'
    ],
    highlight: '60% More Direct Bookings',
  },
  {
    industry: 'Retail / Fashion',
    client: 'E-commerce Brand in Ghana',
    icon: ShoppingCart,
    challenge: 'High ad spend but extremely low conversion rates. Bleeding money daily.',
    solution: 'Complete sales funnel rebuild + Meta Ads strict re-optimization and retargeting.',
    results: [
      'Reduced cost-per-purchase by 65%',
      'Achieved a 4.2x return on ad spend (ROAS)',
      'Overall online revenue doubled in just 90 days'
    ],
    highlight: '4.2x ROAS',
  }
];

export default function Results() {
  return (
    <div className="flex flex-col w-full pb-24">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-24 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            Case Studies
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-[#0F172A] mb-4 tracking-tight">
            Verified Outcomes for <span className="text-[#006272]">Growing Brands</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto">
            These are not theoretical case models. These are audited revenue and customer acquisition metrics.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-6xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, idx) => {
            const Icon = study.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col shadow-sm hover:border-[#006272] transition-colors"
              >
                <div className="p-8 pb-0 flex justify-between items-start">
                   <div>
                     <span className="text-xs font-bold text-[#006272] uppercase tracking-wider bg-[#006272]/10 px-3 py-1 rounded-full border border-[#006272]/20">{study.industry}</span>
                     <h2 className="text-2xl font-extrabold font-heading mt-4 text-[#0F172A]">{study.client}</h2>
                   </div>
                   <div className="bg-[#006272]/10 p-3.5 rounded-2xl text-[#006272]">
                     <Icon size={28} />
                   </div>
                </div>
                
                <div className="p-8 space-y-6 flex-1">
                  <div>
                    <h3 className="text-xs font-bold text-[#006272] mb-1.5 uppercase tracking-wider">The Challenge</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#006272] mb-1.5 uppercase tracking-wider">Our Solution</h3>
                    <p className="text-slate-800 text-sm leading-relaxed font-medium">{study.solution}</p>
                  </div>
                  <div className="pt-6 border-t border-[#E2E8F0]">
                    <h3 className="text-xs font-bold text-[#006272] mb-3 uppercase tracking-wider">The Results</h3>
                    <ul className="space-y-2.5">
                      {study.results.map((res, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <TrendingUp size={18} className="text-[#006272] shrink-0 mt-0.5" />
                          <span className="text-[#0F172A] font-semibold text-sm">{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#006272] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white">
                  <div>
                    <span className="text-xs text-teal-100 uppercase tracking-wider font-semibold block">Key Outcome</span>
                    <span className="text-xl font-extrabold font-heading text-white">{study.highlight}</span>
                  </div>
                  <Link 
                    to="/contact" 
                    className="bg-white text-[#006272] hover:bg-teal-50 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center gap-1.5 shrink-0"
                  >
                    Get Similar Results <ArrowUpRight size={15}/>
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  );
}
