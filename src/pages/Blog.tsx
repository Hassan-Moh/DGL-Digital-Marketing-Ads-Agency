import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Facebook Ads', 'SEO', 'Branding', 'AI Tools', 'Business Growth', 'Social Media'];

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPosts(data.posts);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredPosts = posts.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-24 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            Insights & Guides
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-[#0F172A] mb-4 tracking-tight">
            Digital Growth <span className="text-[#006272]">Intelligence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Actionable strategies, conversion frameworks, and market research for scaling businesses in Ghana.
          </p>
          
          <div className="max-w-md mx-auto mt-8 relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles & strategies..." 
              className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-5 py-3.5 pl-12 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#006272] focus:bg-white transition-all text-sm font-medium shadow-xs"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 w-full mt-10">
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-[#006272] text-white shadow-xs' 
                  : 'bg-white text-slate-600 border border-[#E2E8F0] hover:border-[#006272] hover:text-[#006272]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-base font-semibold text-slate-400 animate-pulse">Loading articles...</div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#E2E8F0] rounded-3xl p-8 max-w-lg mx-auto">
            <p className="text-slate-600 font-medium">No articles matched your filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <motion.div 
                key={post.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden group hover:border-[#006272] hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-44 bg-[#F8FAFC] border-b border-[#E2E8F0] relative overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 bg-[#006272]/5 flex items-center justify-center">
                    <span className="font-heading font-black text-2xl text-[#006272]/15 uppercase tracking-wider">{post.category}</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#006272] text-white text-[11px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider shadow-xs">{post.category}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold font-heading text-[#0F172A] mb-2 group-hover:text-[#006272] transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] mt-auto">
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5"><Clock size={14} className="text-[#006272]"/> {post.readTime}</span>
                    <Link to={`/blog/${post.slug}`} className="text-xs font-bold text-[#006272] hover:text-[#004D59] flex items-center gap-1 transition-colors">
                      Read Analysis <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
