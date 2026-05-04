import { useState, FormEvent } from 'react';
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FreeAudit() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: '',
    websiteUrl: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const res = await fetch('/api/audit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('success');
      }
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-center py-20 px-4 bg-gradient-to-br from-dark via-[#111] to-secondary-bg">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Value Prop */}
        <div className="space-y-8">
          <div className="inline-block bg-accent text-black font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wider mb-2">
            Limited Time Offer
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight text-white mb-6">
            Get Your FREE Digital Marketing Audit <br/><span className="text-accent">— Worth GHS 500</span>
          </h1>
          <p className="text-xl text-gray-300 font-medium">
            We'll analyze your online presence and show you exactly how to get more customers — at no cost to you.
          </p>

          <div className="pt-8 border-t border-white/10 space-y-4">
            <h3 className="font-bold text-lg mb-4 text-white">What's Included in the Audit:</h3>
            {[
              "Website Speed & SEO Score Analysis",
              "Social Media Presence Review",
              "Competitor Analysis in your Area",
              "Ad Account Audit (if running ads)",
              "Custom Growth Recommendations Roadmap"
            ].map((item, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 size={24} className="text-accent shrink-0" />
                 <span className="text-gray-200 text-lg">{item}</span>
               </div>
            ))}
          </div>

          <div className="pt-8 flex items-center gap-6 opacity-70 grayscale">
            <ShieldCheck size={32} className="text-white" />
            <div className="flex gap-1 text-white">
              {[1,2,3,4,5].map(x => <Star key={x} size={20} fill="currentColor" />)}
            </div>
            <span className="font-bold text-white text-sm tracking-widest uppercase">Trusted in Ghana</span>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-[#161616] border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary rounded-full blur-2xl opacity-50"></div>
          
          {status === 'success' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
              <CheckCircle2 size={64} className="text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-4">Audit Requested!</h2>
              <p className="text-gray-400 mb-8 text-lg">We have received your details. Our strategy team will review your digital footprint and WhatsApp you the report within 48 hours.</p>
              <a href="https://wa.me/233541853579" className="text-accent font-bold hover:underline">Want it faster? WhatsApp us now.</a>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <h3 className="text-2xl font-bold mb-6 font-heading text-white">Claim Your Spot Now</h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Full Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent transition-colors" placeholder="Enter your name" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">WhatsApp Number</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent transition-colors" placeholder="054 XXX XXXX" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Business Type / Industry</label>
                <input required type="text" value={formData.businessType} onChange={e => setFormData({...formData, businessType: e.target.value})} className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent transition-colors" placeholder="e.g. Restaurant, Real Estate, E-com" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Website or Social Media Link</label>
                <input type="url" value={formData.websiteUrl} onChange={e => setFormData({...formData, websiteUrl: e.target.value})} className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent transition-colors" placeholder="instagram.com/yourhandle" />
                <p className="text-xs text-gray-500 mt-2">Optional but highly recommended so we can audit.</p>
              </div>

              <button disabled={status === 'submitting'} type="submit" className="w-full bg-accent hover:bg-amber-400 text-black font-extrabold py-5 rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] text-lg uppercase tracking-wide mt-4 disabled:opacity-70">
                {status === 'submitting' ? 'Processing...' : 'Claim My Free Audit Now'}
              </button>
              
              <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={14} /> Your information is secure and confidential.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
