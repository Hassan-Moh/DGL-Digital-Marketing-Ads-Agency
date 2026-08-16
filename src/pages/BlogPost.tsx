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

  if (loading) return <div className="pt-32 text-center text-lg font-semibold text-slate-500 animate-pulse pb-96">Loading article...</div>;
  if (!post) return <div className="pt-32 text-center text-lg font-bold text-red-600 pb-96">Article not found.</div>;

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Article Header */}
      <section className="pt-24 pb-16 px-4 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-2 text-[#006272] text-xs sm:text-sm font-bold hover:underline mb-6">
            <ArrowLeft size={16} /> Back to All Articles
          </Link>
          
          <div className="flex flex-wrap gap-3 items-center mb-6">
            <span className="bg-[#006272]/10 text-[#006272] text-xs font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider border border-[#006272]/20">{post.category}</span>
            <span className="text-slate-500 text-xs font-semibold flex items-center gap-1"><Calendar size={13}/> {post.date}</span>
            <span className="text-slate-500 text-xs font-semibold flex items-center gap-1"><Clock size={13}/> {post.readTime}</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-[#0F172A] leading-tight mb-4">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
           {/* Visual Banner placeholder */}
           <div className="w-full h-64 md:h-80 bg-[#F8FAFC] rounded-2xl mb-10 flex items-center justify-center border border-[#E2E8F0] shadow-xs">
              <span className="text-[#006272]/30 font-extrabold tracking-widest uppercase text-sm sm:text-base">DGL Market Briefing</span>
           </div>
           
           <article className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
             <div dangerouslySetInnerHTML={{ __html: post.content }} />
             
             <h2 className="text-2xl font-bold font-heading text-[#0F172A] mt-10 mb-4">Understanding the Market Realities</h2>
             <p className="text-slate-600 leading-relaxed mb-6">
               For most SMEs across Ghana, digital marketing is often treated as an expense rather than a predictable revenue generation mechanism. You invest budget, but without precision tracking and tailored local copywriting, conversion rates falter. Maximizing returns requires alignment between search intent, regional payment mechanisms (Mobile Money vs Cards), and instant communication channels.
             </p>
             <blockquote className="border-l-4 border-[#006272] pl-6 py-4 my-8 italic bg-[#F8FAFC] rounded-r-xl text-slate-800 font-medium">
               "Your digital funnel is the only acquisition asset operating 24/7 on your behalf. Constructing it systematically is the highest ROI investment for any growing Ghanaian company."
             </blockquote>
             <h3 className="text-xl font-bold font-heading text-[#0F172A] mt-8 mb-4">Strategic Execution Steps</h3>
             <ul className="list-disc pl-6 space-y-2 text-slate-600">
               <li>Conduct a full audit of existing ad placements and customer acquisition cost</li>
               <li>Segment audience geography with surgical targeting (e.g. Accra, Kumasi, Tamale)</li>
               <li>Integrate automated WhatsApp lead follow-ups within 5 minutes of inquiry submission</li>
             </ul>
           </article>

           <div className="mt-14 pt-8 border-t border-[#E2E8F0] flex items-center justify-between">
             <div className="flex items-center gap-3.5">
               <div className="w-11 h-11 bg-[#006272] text-white rounded-xl flex items-center justify-center font-extrabold text-sm shadow-xs">DGL</div>
               <div>
                 <p className="font-bold text-sm text-[#0F172A]">DGL Strategic Team</p>
                 <p className="text-xs text-slate-500 font-medium">Growth Architects</p>
               </div>
             </div>
             <button 
               onClick={() => navigator.clipboard && navigator.clipboard.writeText(window.location.href)}
               className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-[#F8FAFC] hover:bg-slate-100 px-4 py-2 rounded-xl border border-[#E2E8F0] transition-colors"
             >
               <Share2 size={15} /> Copy Link
             </button>
           </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
           <div className="bg-white p-8 rounded-3xl border border-[#E2E8F0] shadow-sm text-center sticky top-28">
             <div className="w-14 h-14 bg-[#006272]/10 rounded-2xl flex items-center justify-center mx-auto mb-5 text-[#006272]">
               <MessageCircle size={28} />
             </div>
             <h3 className="text-xl font-extrabold font-heading text-[#0F172A] mb-2">Need Help Executing This?</h3>
             <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
               Eliminate guesswork from your marketing budget. Let DGL build a high-converting, automated acquisition strategy tailored for your brand.
             </p>
             <a 
               href="https://wa.me/233541853579" 
               className="block w-full bg-[#006272] hover:bg-[#004D59] text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm"
             >
               Consult a DGL Strategist
             </a>
             <Link to="/free-audit" className="block w-full mt-4 text-xs font-bold text-[#006272] hover:underline transition-colors">
               Or claim a Free Growth Audit &rarr;
             </Link>
           </div>
        </aside>
      </section>
    </div>
  );
}
