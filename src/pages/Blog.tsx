import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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

  const filteredPosts = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col w-full pb-24">
      <section className="pt-32 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">Digital Growth Insights</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">Latest strategies, tips, and news to help your Ghanaian business scale.</p>
        
        <div className="max-w-xl mx-auto mt-10 relative">
          <input 
            type="text" 
            placeholder="Search articles..." 
            className="w-full bg-[#111] border border-white/20 rounded-full px-6 py-4 pl-14 text-white focus:outline-none focus:border-accent transition-colors"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-primary text-white' : 'bg-[#111] text-gray-400 border border-white/10 hover:border-white/30'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-xl text-gray-400 animate-pulse">Loading insights...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <motion.div 
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors flex flex-col"
              >
                <div className="h-48 bg-secondary-bg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                  {/* Visual placeholder */}
                  <div className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 bg-primary/20 flex items-center justify-center">
                    <span className="font-heading font-black text-4xl text-white/10 uppercase">{post.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-accent text-black text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
                    <span className="text-xs text-gray-500 font-medium flex items-center gap-1"><Clock size={14}/> {post.readTime}</span>
                    <Link to={`/blog/${post.slug}`} className="text-sm font-bold text-accent group-hover:text-primary flex items-center gap-1 transition-colors">
                      Read More <ArrowRight size={14} />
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
