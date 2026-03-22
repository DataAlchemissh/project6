import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { PageHero } from '../components/PageHero';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', dob: '', subject: '', problem: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        timestamp: new Date().toISOString(),
      });
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', dob: '', subject: '', problem: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero 
        title="Get in Touch" 
        subtitle="Start your spiritual journey today. We are here to guide you." 
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=1920"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8">Contact Information</h2>
              <p className="text-xl text-white/50 mb-12 leading-relaxed">
                Have questions about our services or want to book a private session? 
                Reach out to us and we'll get back to you within 24 hours.
              </p>
              
              <div className="space-y-8">
                {[
                  { icon: Mail, label: 'Email Us', value: 'consult@dharmastroguru.in' },
                  { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                  { icon: MapPin, label: 'Visit Us', value: 'New Delhi, India (Global Virtual Support)' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[#D4AF37]">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/30 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-xl font-bold">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-12 rounded-[2rem]"
            >
              {isSuccess ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-20 h-20 text-[#D4AF37] mx-auto mb-6" />
                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-white/50 mb-8">Thank you for reaching out. Our team will contact you shortly.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Date of Birth</label>
                      <input 
                        type="date" 
                        required
                        value={formData.dob}
                        onChange={e => setFormData({ ...formData, dob: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Subject</label>
                    <input 
                      type="text" 
                      required
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors"
                      placeholder="Career Guidance / Vastu Consultation"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/50 mb-2 uppercase tracking-widest">Describe Your Problem</label>
                    <textarea 
                      required
                      value={formData.problem}
                      onChange={e => setFormData({ ...formData, problem: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:border-[#D4AF37] outline-none transition-colors h-40"
                      placeholder="Please share details about your concerns..."
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#D4AF37] text-black py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#B8962E] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : <><Send className="w-5 h-5" /> Send Message</>}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Map Placeholder */}
      <section className="h-[400px] bg-white/5 border-y border-white/10 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/30 uppercase tracking-widest text-sm font-bold">Interactive Map Placeholder</p>
        </div>
      </section>
    </div>
  );
}
