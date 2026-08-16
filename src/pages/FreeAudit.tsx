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
    <div className="flex flex-col w-full min-h-screen items-center justify-center py-20 px-4 bg-[#F8FAFC]">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Value Prop */}
        <div className="space-y-6">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider border border-[#006272]/20">
            Complimentary Growth Evaluation
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold font-heading leading-tight text-[#0F172A]">
            Get Your Comprehensive Digital Audit <br/>
            <span className="text-[#006272]">— Valued at GHS 500 (Free)</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            We will conduct a detailed forensic review of your website, search positioning, and ad funnels to pinpoint immediate revenue leakage.
          </p>

          <div className="pt-6 border-t border-[#E2E8F0] space-y-3.5">
            <h3 className="font-bold text-sm text-[#0F172A] uppercase tracking-wider">What Our Audit Examines:</h3>
            {[
              "Website Speed, Mobile UX & Core Web Vitals",
              "Local Search & Google Business Profile Ranking",
              "Competitor Ad Strategy & Market Density",
              "Social Media Conversion & Lead Capture Flow",
              "Tailored Step-by-Step Strategic Roadmap"
            ].map((item, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 size={20} className="text-[#006272] shrink-0" />
                 <span className="text-slate-700 text-sm font-medium">{item}</span>
               </div>
            ))}
          </div>

          <div className="pt-6 flex items-center gap-4 text-slate-500">
            <ShieldCheck size={28} className="text-[#006272]" />
            <div className="flex gap-1 text-amber-500">
              {[1,2,3,4,5].map(x => <Star key={x} size={16} fill="currentColor" />)}
            </div>
            <span className="font-bold text-slate-700 text-xs tracking-wider uppercase">Verified Agency Performance</span>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white border border-[#E2E8F0] p-8 md:p-10 rounded-3xl shadow-sm relative">
          {status === 'success' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16 px-4">
              <CheckCircle2 size={56} className="text-[#006272] mx-auto mb-5" />
              <h2 className="text-2xl font-extrabold text-[#0F172A] mb-3">Audit Requested!</h2>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">We have received your application. Our digital analytics team will inspect your assets and send a comprehensive breakdown to your WhatsApp within 48 hours.</p>
              <a href="https://wa.me/233541853579" className="text-xs font-bold text-[#006272] hover:underline">Want priority review? Message our director on WhatsApp &rarr;</a>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-5">
                <h3 className="text-xl font-extrabold font-heading text-[#0F172A]">Request Your Audit</h3>
                <p className="text-xs text-slate-500 mt-1">Zero obligation. 100% confidential analysis.</p>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name *</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="e.g. Ibrahim Sulemana" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">WhatsApp Number *</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="054 XXX XXXX" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Business Type / Industry *</label>
                <input required type="text" value={formData.businessType} onChange={e => setFormData({...formData, businessType: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="e.g. Hospitality, Retail, Real Estate" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Website or Social Media URL</label>
                <input type="text" value={formData.websiteUrl} onChange={e => setFormData({...formData, websiteUrl: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="instagram.com/mybusiness or domain.com" />
                <p className="text-[11px] text-slate-400 mt-1">Allows us to audit your existing digital assets.</p>
              </div>

              <button 
                disabled={status === 'submitting'} 
                type="submit" 
                className="w-full bg-[#006272] hover:bg-[#004D59] text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm uppercase tracking-wider mt-3 disabled:opacity-70"
              >
                {status === 'submitting' ? 'Submitting Application...' : 'Claim My Free Audit'}
              </button>
              
              <p className="text-[11px] text-center text-slate-500 mt-3 flex items-center justify-center gap-1">
                <ShieldCheck size={13} className="text-[#006272]" /> Your data is protected by strict client confidentiality.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
