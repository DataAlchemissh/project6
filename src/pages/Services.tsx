import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Service } from '../types';
import { PageHero } from '../components/PageHero';
import { motion } from 'motion/react';
import { Stars, Hash, Home, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: any = {
  Stars: Stars,
  Hash: Hash,
  Home: Home,
  Sparkles: Sparkles,
};

export function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'services'), (snap) => {
      setServices(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service)));
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div>
      <PageHero 
        title="Our Premium Consultations" 
        subtitle="Expert guidance tailored to your unique cosmic blueprint." 
        backgroundImage="https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=1920"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 gap-20">
            {services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Stars;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}
                >
                  <div className="flex-1">
                    <div className="inline-flex p-4 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] mb-6">
                      <Icon className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-bold mb-6">{service.name}</h2>
                    <p className="text-xl text-white/60 leading-relaxed mb-8">
                      {service.description}
                    </p>
                    
                    <div className="space-y-4 mb-10">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3 text-white/80">
                          <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-8">
                      <div>
                        <p className="text-sm text-white/30 uppercase tracking-widest mb-1">Consultation Fee</p>
                        <p className="text-3xl font-bold text-[#D4AF37]">{service.price}</p>
                      </div>
                      <Link 
                        to="/contact" 
                        className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-[#D4AF37] transition-all"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                  
                  <div className="flex-1 w-full">
                    <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                      <img 
                        src={`https://picsum.photos/seed/${service.id}/1200/800`} 
                        alt={service.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
