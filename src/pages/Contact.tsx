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
      <section className="bg-gradient-to-b from-secondary-bg to-dark pt-32 pb-16 px-4 text-center border-b border-white/5">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">Let's Grow Your Business Together</h1>
        <p className="text-xl text-accent font-medium max-w-2xl mx-auto">Reach out today for your FREE consultation and strategy session.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column - Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-2xl font-bold font-heading mb-8 border-b border-white/10 pb-4">Contact Information</h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="bg-primary/20 p-3 rounded-full text-primary shrink-0"><Phone size={24}/></div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Phone</h3>
                    <p className="text-xl font-medium text-white mb-1">054 185 3579</p>
                    <p className="text-xl font-medium text-white">024 699 5737</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-full text-green-500 shrink-0"><MessageSquare size={24}/></div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">WhatsApp</h3>
                    <a href="https://wa.me/233541853579" className="text-lg font-bold text-green-500 hover:underline flex items-center gap-2 mt-2">
                       Click to chat instantly <ArrowRight size={16}/>
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-full text-accent shrink-0"><MapPin size={24}/></div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Locations</h3>
                    <p className="text-lg text-white">Tamale & Accra, Ghana</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-gray-800 p-3 rounded-full text-gray-400 shrink-0"><Clock size={24}/></div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Business Hours</h3>
                    <p className="text-lg text-white">Mon–Sat: 8:00 AM – 6:00 PM GMT</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">Connect with us</h3>
              <div className="flex gap-4">
                {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map(net => (
                  <a key={net} href="#" className="w-12 h-12 bg-[#111] hover:bg-primary border border-white/5 rounded-full flex items-center justify-center transition-colors text-sm font-bold hover:text-white">
                    {net[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#111] p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
               
               <h2 className="text-2xl font-bold font-heading mb-8">Send a Message</h2>
               
               <AnimatePresence mode="wait">
                 {status === 'success' ? (
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                     className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center py-20"
                   >
                     <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
                     <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                     <p className="text-gray-400">Our team will get back to you within 24 hours.</p>
                     <button onClick={() => setStatus('idle')} className="mt-8 text-sm font-bold text-accent hover:underline">Send another message</button>
                   </motion.div>
                 ) : (
                   <motion.form 
                     initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                     onSubmit={handleSubmit} className="space-y-6"
                   >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Full Name *</label>
                         <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Business Name *</label>
                         <input required type="text" value={formData.business} onChange={e => setFormData({...formData, business: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="XYZ Ghana Ltd" />
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Phone Number *</label>
                         <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="024 XXX XXXX" />
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Email Address</label>
                         <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Service Needed</label>
                         <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                           <option value="">Select a service...</option>
                           <option>Facebook & Instagram Ads</option>
                           <option>Google Ads</option>
                           <option>Website Development</option>
                           <option>Branding & Design</option>
                           <option>AI Automation</option>
                           <option>Full Agency Setup</option>
                         </select>
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-gray-400 mb-2">Monthly Budget</label>
                         <select value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                           <option value="">Select budget range...</option>
                           <option>Under GHS 500</option>
                           <option>GHS 500 - 1,000</option>
                           <option>GHS 1,000 - 3,000</option>
                           <option>GHS 3,000+</option>
                           <option>Flexible</option>
                         </select>
                       </div>
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-gray-400 mb-2">Message / Details</label>
                       <textarea rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none" placeholder="Tell us about your current challenges..."></textarea>
                     </div>

                     <button disabled={status === 'submitting'} type="submit" className="w-full bg-primary hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(107,33,168,0.3)] disabled:opacity-70 flex justify-center mt-4">
                       {status === 'submitting' ? 'Sending...' : 'Send Message & Get Free Consultation'}
                     </button>
                     <p className="text-center text-sm text-gray-500 mt-4">
                       Or <a href="https://wa.me/233541853579" className="text-green-500 hover:underline">WhatsApp us directly</a> for a faster response.
                     </p>
                   </motion.form>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed Placeholder */}
      <section className="mt-16 w-full h-[400px] bg-[#111] relative isolate">
         <div className="absolute inset-0 flex items-center justify-center flex-col z-10 text-center pointer-events-none p-4">
            <MapPin size={48} className="text-accent mb-4 opacity-50" />
            <p className="text-2xl font-heading font-bold text-white/50 tracking-widest uppercase">Google Maps Embed: Tamale, Ghana</p>
         </div>
         {/* In production: <iframe src="https://www.google.com/maps/embed?..." width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="opacity-40 grayscale group-hover:grayscale-0 transition-all cursor-pointer"></iframe> */}
      </section>
    </div>
  );
}
