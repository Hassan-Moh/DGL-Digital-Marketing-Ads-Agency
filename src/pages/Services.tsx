import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const servicesDetailed = [
  {
    id: 'facebook-ads',
    title: 'FACEBOOK & INSTAGRAM ADS',
    what: 'Targeted ad campaigns that put your brand in front of the right people at the right time.',
    who: ['Local Restaurants', 'E-commerce Brands', 'Service Businesses', 'Real Estate'],
    deliverables: ['Custom Ad Strategy', 'Creative Design & Copywriting', 'Audience Targeting', 'Continuous Optimization', 'Monthly Reporting'],
    process: ['1. Strategy Call', '2. Creative Setup', '3. Campaign Launch', '4. Scale & Optimize'],
    roi: 'Clients see 3x–10x return on ad spend within 60 days',
  },
  {
    id: 'google-ads',
    title: 'GOOGLE ADS',
    what: 'Search and display ads that capture high-intent buyers actively searching for your products or services.',
    who: ['Plumbers & Roofers', 'Law Firms', 'Hotels & Tour Ops', 'B2B Services'],
    deliverables: ['Keyword Research', 'Search & Display Ads', 'Landing Page Optimization', 'Conversion Tracking', 'Bid Management'],
    process: ['1. Keyword Analysis', '2. Ad Group Creation', '3. Tracking Setup', '4. Launch & Monitor'],
    roi: 'First page visibility within 48 hours of launch',
  },
  {
    id: 'web-dev',
    title: 'WEBSITE DEVELOPMENT',
    what: 'Fast, modern, mobile-first websites built to convert visitors into paying customers.',
    who: ['Any Business needing a home base', 'Startups', 'Retailers shifting online', 'Agencies'],
    deliverables: ['Custom Design', 'Mobile Optimization', 'SEO Fundamentals', 'Lead Capture Forms', 'Fast Hosting Setup'],
    process: ['1. Wireframing', '2. UI/UX Design', '3. Development', '4. Testing & Launch'],
    roi: 'Up to 200% increase in online inquiries',
  },
  {
    id: 'branding',
    title: 'BRANDING & GRAPHIC DESIGN',
    what: 'Professional brand identity that builds trust and makes your business look premium.',
    who: ['New Startups', 'Rebranding Companies', 'Restaurants', 'Retail Brands'],
    deliverables: ['Logo Design', 'Brand Guidelines', 'Social Media Templates', 'Print Materials', 'Color Palette & Typography'],
    process: ['1. Brand Discovery', '2. Concept Options', '3. Refinement', '4. Final Delivery'],
    roi: 'Businesses with strong branding earn 33% more revenue',
  },
  {
    id: 'ai-automation',
    title: 'AI AUTOMATION SYSTEMS',
    what: 'Smart automation tools that handle customer inquiries, follow-ups, and lead nurturing on autopilot.',
    who: ['High-volume B2C businesses', 'Medical Clinics', 'Real Estate Agents', 'E-com stores'],
    deliverables: ['AI Chatbot Setup', 'CRM Integration', 'Email/SMS Sequences', 'Auto-Replies', 'Workflow Automation'],
    process: ['1. Process Audit', '2. Bot Training', '3. Integration', '4. Live Deployment'],
    roi: 'Save 10+ hours per week and never miss a lead',
  },
  {
    id: 'social-media',
    title: 'SOCIAL MEDIA MARKETING',
    what: 'Content strategy, posting, and community management that builds your audience and drives engagement.',
    who: ['Retailers', 'Influencers & Public Figures', 'Restaurants', 'Lifestyle Brands'],
    deliverables: ['Content Calendar', 'Post Creation', 'Community Management', 'Hashtag Strategy', 'Growth Analytics'],
    process: ['1. Goal Setting', '2. Content Planning', '3. Creation & Scheduling', '4. Interaction'],
    roi: '3x–5x increase in page engagement and following',
  },
  {
    id: 'funnels',
    title: 'LEAD GENERATION FUNNELS',
    what: 'Multi-step funnel systems that attract, capture, and convert cold traffic into warm buyers.',
    who: ['Coaches & Consultants', 'Software Companies', 'B2B Services', 'Agencies'],
    deliverables: ['Lead Magnet Creation', 'Landing Page Build', 'Email Drip Campaign', 'Sales Page Design', 'A/B Testing'],
    process: ['1. Offer Creation', '2. Funnel Mapping', '3. Building Assets', '4. Traffic Launch'],
    roi: '50–200 new leads per month depending on budget',
  },
  {
    id: 'consulting',
    title: 'BUSINESS CONSULTING',
    what: 'Strategic growth consulting to help business owners build a clear, digital-first marketing roadmap.',
    who: ['CEOs', 'Founders', 'Marketing Directors', 'Stubborn Traditional Businesses'],
    deliverables: ['1-on-1 Sessions', 'Marketing Audit', 'Action Plan Doc', 'Tool Recommendations', 'Hiring Advice'],
    process: ['1. Initial Assessment', '2. Deep Dive Session', '3. Strategy Delivery', '4. Follow-up'],
    roi: 'Clarity + action plan in one session',
  }
];

export default function Services() {
  return (
    <div className="flex flex-col w-full pb-20">
      <section className="bg-primary pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">Services Designed to Grow Your Business</h1>
        <p className="text-xl text-accent font-medium">Every service at DGL is built around one goal — your growth</p>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-16 space-y-24">
        {servicesDetailed.map((service, idx) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-[#111] rounded-3xl p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-colors"></div>
            
            <h2 className="text-3xl font-heading font-bold text-accent mb-6">{service.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide border-b border-white/10 pb-2">What It Is</h3>
                  <p className="text-gray-300 leading-relaxed text-lg">{service.what}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 uppercase tracking-wide border-b border-white/10 pb-2">Who It's For</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.who.map((item, i) => (
                      <li key={i} className="text-gray-400 flex items-center gap-2 text-sm">
                        <CheckCircle size={14} className="text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 uppercase tracking-wide border-b border-white/10 pb-2">What You Get</h3>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="text-gray-300 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0"></span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-3 uppercase tracking-wide border-b border-white/10 pb-2">The Process</h3>
                  <div className="flex flex-wrap gap-2 text-sm font-medium">
                    {service.process.map((step, i) => (
                      <span key={i} className="bg-white/5 border border-white/10 px-3 py-1 rounded-md text-gray-300">{step}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-primary/20 border border-primary p-6 rounded-xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="block text-sm text-accent font-bold uppercase tracking-widest mb-1">Expected Results</span>
                <span className="text-xl font-bold text-white font-heading">{service.roi}</span>
              </div>
              <a href="https://wa.me/233541853579" className="bg-accent text-black px-8 py-3 rounded-full font-bold hover:bg-amber-400 transition-colors shrink-0">
                Start This Service
              </a>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
