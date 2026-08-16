import { useState, FormEvent } from 'react';
import { Phone, MapPin, MessageSquare, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    phone: '',
    email: '',
    service: '',
    budget: '',
    source: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', business: '', phone: '', email: '', service: '', budget: '', source: '', message: '' });
      }
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-24 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#006272]/10 text-[#006272] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 border border-[#006272]/20">
            Direct Consultation
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-[#0F172A] mb-4 tracking-tight">
            Let's Scale Your Business <span className="text-[#006272]">Together</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto">
            Connect directly with our strategy team in Tamale or Accra to design your customized digital acquisition engine.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-[#E2E8F0] shadow-sm">
              <h2 className="text-xl font-bold font-heading text-[#0F172A] mb-6 border-b border-[#E2E8F0] pb-4">
                Office & Direct Lines
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-[#006272]/10 p-3 rounded-xl text-[#006272] shrink-0">
                    <Phone size={20}/>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#006272] uppercase tracking-wider mb-1">Direct Phone Lines</h3>
                    <p className="text-base font-bold text-[#0F172A]">054 185 3579</p>
                    <p className="text-base font-bold text-[#0F172A]">024 699 5737</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl shrink-0 border border-emerald-200">
                    <MessageSquare size={20}/>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">Instant WhatsApp Support</h3>
                    <a href="https://wa.me/233541853579" className="text-sm font-bold text-emerald-700 hover:underline flex items-center gap-1.5 mt-0.5">
                       Click to chat with an expert <ArrowRight size={14}/>
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-[#006272]/10 p-3 rounded-xl text-[#006272] shrink-0">
                    <MapPin size={20}/>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#006272] uppercase tracking-wider mb-1">Operating Hubs</h3>
                    <p className="text-base font-medium text-slate-800">Tamale & Accra, Ghana</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl text-slate-600 shrink-0">
                    <Clock size={20}/>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Business Hours</h3>
                    <p className="text-base font-medium text-slate-800">Mon–Sat: 8:00 AM – 6:00 PM GMT</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-[#E2E8F0]">
              <h3 className="text-xs font-bold text-[#006272] uppercase tracking-wider mb-3">Official Channels</h3>
              <p className="text-xs text-slate-600 mb-4">Follow DGL on social platforms for real-time campaign breakdowns and growth insights.</p>
              <div className="flex gap-2.5">
                {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map(net => (
                  <span key={net} className="px-3.5 py-1.5 bg-white border border-[#E2E8F0] text-slate-700 rounded-xl text-xs font-bold shadow-2xs">
                    {net}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-[#E2E8F0] shadow-sm relative overflow-hidden">
               <h2 className="text-2xl font-extrabold font-heading text-[#0F172A] mb-2">Send an Inquiry</h2>
               <p className="text-slate-600 text-sm mb-8">Fill out the details below and an account director will contact you within 24 hours.</p>
               
               <AnimatePresence mode="wait">
                 {status === 'success' ? (
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                     className="bg-teal-50 border border-teal-200 rounded-2xl p-8 text-center py-16"
                   >
                     <CheckCircle2 size={44} className="text-[#006272] mx-auto mb-4" />
                     <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Inquiry Submitted Successfully</h3>
                     <p className="text-slate-600 text-sm max-w-sm mx-auto">Our growth strategist is reviewing your submission and will reach out shortly via phone or WhatsApp.</p>
                     <button onClick={() => setStatus('idle')} className="mt-6 text-xs font-bold text-[#006272] hover:underline">Submit another inquiry</button>
                   </motion.div>
                 ) : (
                   <motion.form 
                     initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                     onSubmit={handleSubmit} className="space-y-5"
                   >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name *</label>
                         <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="Kwame Mensah" />
                       </div>
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Business Name *</label>
                         <input required type="text" value={formData.business} onChange={e => setFormData({...formData, business: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="Savannah Lodge Ltd" />
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Phone / WhatsApp Number *</label>
                         <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="054 XXX XXXX" />
                       </div>
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                         <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs" placeholder="kwame@example.com" />
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Primary Goal / Service</label>
                         <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs">
                           <option value="">Select a service...</option>
                           <option>Meta (Facebook & IG) Ads</option>
                           <option>Google Search & Maps Ads</option>
                           <option>Lead Generation Funnel</option>
                           <option>Website Design & Dev</option>
                           <option>AI Automation & Chatbots</option>
                           <option>Brand Identity Design</option>
                         </select>
                       </div>
                       <div>
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Monthly Marketing Budget</label>
                         <select value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all shadow-xs">
                           <option value="">Select budget range...</option>
                           <option>Under GHS 1,000</option>
                           <option>GHS 1,000 - 3,000</option>
                           <option>GHS 3,000 - 6,000</option>
                           <option>GHS 6,000+</option>
                           <option>Flexible / Enterprise</option>
                         </select>
                       </div>
                     </div>

                     <div>
                       <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Describe Your Current Challenge</label>
                       <textarea rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#006272] focus:bg-white transition-all resize-none shadow-xs" placeholder="Tell us about your target customers, current ad spend, or conversion bottlenecks..."></textarea>
                     </div>

                     <button 
                       disabled={status === 'submitting'} 
                       type="submit" 
                       className="w-full bg-[#006272] hover:bg-[#004D59] text-white font-bold py-4 rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-70 flex justify-center text-sm mt-2"
                     >
                       {status === 'submitting' ? 'Submitting Inquiry...' : 'Submit Inquiry & Request Strategy Call'}
                     </button>
                   </motion.form>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed Section */}
      <section className="mt-16 w-full h-[280px] bg-[#F8FAFC] border-y border-[#E2E8F0] relative flex items-center justify-center text-center p-6">
         <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#006272]/10 rounded-2xl flex items-center justify-center text-[#006272] mb-3">
              <MapPin size={24} />
            </div>
            <h4 className="text-base font-extrabold text-[#0F172A] font-heading">Tamale & Accra Operations</h4>
            <p className="text-xs text-slate-500 font-medium mt-1">Providing on-ground support and pan-African digital growth campaigns</p>
         </div>
      </section>
    </div>
  );
}
