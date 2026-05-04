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
      <section className="bg-gradient-to-b from-secondary-bg to-dark pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4 text-white">Real Results for Real Businesses</h1>
        <p className="text-xl text-accent font-medium max-w-2xl mx-auto">These are not promises. These are proven outcomes.</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {caseStudies.map((study, idx) => {
            const Icon = study.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#111] border border-white/10 rounded-3xl overflow-hidden flex flex-col hover:border-primary/50 transition-colors"
              >
                <div className="p-8 pb-0 flex justify-between items-start">
                   <div>
                     <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">{study.industry}</span>
                     <h2 className="text-2xl font-bold font-heading mt-4 text-white">{study.client}</h2>
                   </div>
                   <div className="bg-primary/20 p-4 rounded-2xl text-primary">
                     <Icon size={32} />
                   </div>
                </div>
                
                <div className="p-8 space-y-6 flex-1">
                  <div>
                    <h3 className="text-sm font-bold text-accent mb-2 uppercase tracking-wide">The Challenge</h3>
                    <p className="text-gray-400 leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-accent mb-2 uppercase tracking-wide">Our Solution</h3>
                    <p className="text-gray-300 leading-relaxed font-medium">{study.solution}</p>
                  </div>
                  <div className="pt-6 border-t border-white/10">
                    <h3 className="text-sm font-bold text-accent mb-4 uppercase tracking-wide">The Results</h3>
                    <ul className="space-y-3">
                      {study.results.map((res, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <TrendingUp size={20} className="text-green-500 shrink-0 mt-0.5" />
                          <span className="text-white font-medium">{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary to-purple-900 p-6 flex items-center justify-between">
                  <div className="text-2xl font-black text-accent">{study.highlight}</div>
                  <Link to="/contact" className="bg-white text-black px-5 py-2.5 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors flex items-center gap-1">
                    Get Similar Results <ArrowUpRight size={16}/>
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
