import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, MessageCircle, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPost(data.post);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="pt-32 text-center text-xl animate-pulse pb-96">Loading article...</div>;
  if (!post) return <div className="pt-32 text-center text-xl text-red-400 pb-96">Article not found.</div>;

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Article Header */}
      <section className="pt-32 pb-16 px-4 bg-secondary-bg/50 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-2 text-accent text-sm font-bold hover:underline mb-8">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          
          <div className="flex gap-3 items-center mb-6">
            <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{post.category}</span>
            <span className="text-gray-400 text-sm flex items-center gap-1"><Calendar size={14}/> {post.date}</span>
            <span className="text-gray-400 text-sm flex items-center gap-1"><Clock size={14}/> {post.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight mb-8">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
           {/* Placeholder for hero image */}
           <div className="w-full h-64 md:h-96 bg-[#111] rounded-2xl mb-10 flex items-center justify-center border border-white/5 shadow-2xl">
              <span className="text-white/20 font-bold tracking-widest uppercase">Article Hero Image</span>
           </div>
           
           <article className="prose prose-invert prose-lg prose-headings:font-heading prose-headings:text-white prose-a:text-accent max-w-none">
             <div dangerouslySetInnerHTML={{ __html: post.content }} />
             
             {/* Fallback dummy content since API just sends a paragraph */}
             <h2 className="text-2xl font-bold mt-10 mb-4">Understanding the Nuances</h2>
             <p className="text-gray-300 leading-relaxed mb-6">
               For most SMEs in Ghana, digital marketing seems like a black box. You put money in, and ideally, customers come out. But the reality is far more intricate. It requires a precise understanding of audience geography, spending power, and cultural touchpoints.
             </p>
             <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 italic bg-[#111] p-6 rounded-r-xl text-gray-200">
               "Your website is the only piece of digital real estate you actually own. Don't build your house on rented land."
             </blockquote>
             <h3 className="text-xl font-bold mt-8 mb-4">The Action Plan</h3>
             <ul className="list-disc pl-6 space-y-2 text-gray-300">
               <li>Audit your current ad spend</li>
               <li>Refine your target demographics down to specific regions (e.g. East Legon vs Tamale Central)</li>
               <li>Implement robust conversion tracking using Meta Pixel</li>
             </ul>
           </article>

           <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-xl">DGL</div>
               <div>
                 <p className="font-bold text-white">DGL Growth Team</p>
                 <p className="text-sm text-gray-400">Marketing Architects</p>
               </div>
             </div>
             <button className="flex items-center gap-2 text-sm font-bold bg-[#111] hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-colors">
               <Share2 size={16} /> Share
             </button>
           </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
           <div className="bg-gradient-to-b from-primary/20 to-[#111] p-8 rounded-3xl border border-primary/30 text-center sticky top-32">
             <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 text-black">
               <MessageCircle size={32} />
             </div>
             <h3 className="text-2xl font-bold font-heading mb-4">Need Help Applying This?</h3>
             <p className="text-gray-400 text-sm leading-relaxed mb-8">
               Stop guessing with your marketing budget. Let our experts build a custom strategy for your business.
             </p>
             <a href="https://wa.me/233541853579" className="block w-full bg-accent hover:bg-amber-400 text-black font-bold py-4 rounded-xl transition-colors shadow-lg">
               Talk to DGL Expert
             </a>
             <Link autoFocus={false} to="/free-audit" className="block w-full mt-4 text-sm font-bold text-white hover:text-accent transition-colors">
               Or get a FREE Audit &rarr;
             </Link>
           </div>
        </aside>
      </section>
    </div>
  );
}
