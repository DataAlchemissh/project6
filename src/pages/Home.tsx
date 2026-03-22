import { usePageContent } from '../hooks/usePageContent';
import { motion } from 'motion/react';
import { Stars, Hash, Home as HomeIcon, ArrowRight, Star, Calendar, MessageCircle, Play, AlertCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { BlogPost } from '../types';

export function Home() {
  const { content, loading } = usePageContent('home');
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const whatsappUrl = "https://wa.me/919876543210";

  useEffect(() => {
    const fetchPosts = async () => {
      const q = query(collection(db, 'posts'), orderBy('date', 'desc'), limit(3));
      const snap = await getDocs(q);
      setFeaturedPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!content) return <div className="h-screen flex items-center justify-center">Page not found</div>;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={content.hero.backgroundImage} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#0A0A0A]" />
          
          {/* Cosmic Zodiac Wheel Overlay (Subtle) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-[800px] h-[800px] border-[20px] border-[#D4AF37] rounded-full animate-[spin_60s_linear_infinite]" />
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 uppercase"
          >
            {content.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {content.hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/contact" 
              className="w-full sm:w-auto bg-[#D4AF37] text-black px-10 py-5 rounded-full text-lg font-bold hover:bg-[#B8962E] transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Book Consultation <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-[#128C7E] transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Talk on WhatsApp <MessageCircle className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Sections Mapping */}
      {content.sections.map((section, idx) => {
        if (section.type === 'intro') {
          return (
            <section key={idx} className="py-24 bg-[#0A0A0A]">
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                      <img 
                        src="https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=800" 
                        alt="Dharam Singh" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] p-8 rounded-2xl text-black">
                      <p className="text-4xl font-bold">5+</p>
                      <p className="text-sm font-bold uppercase tracking-widest">Years Experience</p>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tighter">{section.title}</h2>
                    <p className="text-xl text-white/60 leading-relaxed mb-8">
                      {section.content}
                    </p>
                    <Link to="/about" className="text-[#D4AF37] font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-widest text-sm">
                      Read Full Story <ArrowRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        }

        if (section.type === 'problems') {
          return (
            <section key={idx} className="py-24 bg-white/5">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{section.title}</h2>
                  <p className="text-white/50 text-xl">Divine solutions for life's most challenging questions.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {section.items?.map((item: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-8 rounded-2xl bg-black border border-white/10 hover:border-[#D4AF37]/50 transition-all group"
                    >
                      <AlertCircle className="w-8 h-8 text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === 'services') {
          return (
            <section key={idx} className="py-24 bg-[#0A0A0A]">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 uppercase tracking-tighter">{section.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {[
                    { title: 'Astrology', icon: Stars, desc: 'Vedic & Bhrigu Nandi Nadi insights.' },
                    { title: 'Numerology', icon: Hash, desc: 'Name & destiny alignment.' },
                    { title: 'Vastu', icon: HomeIcon, desc: 'Remedies without demolition.' },
                    { title: 'Remedies', icon: Sparkles, desc: 'Gemstones & spiritual solutions.' },
                  ].map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 transition-all group"
                    >
                      <s.icon className="w-12 h-12 text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform" />
                      <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                      <p className="text-white/50 mb-8">{s.desc}</p>
                      <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === 'youtube') {
          return (
            <section key={idx} className="py-24 bg-white/5">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{section.title}</h2>
                  <p className="text-white/50 text-xl">Deep dive into spiritual wisdom through our videos.</p>
                </div>
                <div className="aspect-video max-w-4xl mx-auto rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={section.content} 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </section>
          );
        }

        if (section.type === 'testimonials') {
          return (
            <section key={idx} className="py-24 bg-[#0A0A0A]">
              <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center uppercase tracking-tighter">{section.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {section.items?.map((t: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="p-10 rounded-3xl bg-white/5 border border-white/10"
                    >
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />)}
                      </div>
                      <p className="text-xl italic text-white/80 mb-8">"{t.text}"</p>
                      <p className="font-bold text-[#D4AF37]">— {t.name}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === 'cta_banner') {
          return (
            <section key={idx} className="py-24 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#D4AF37]" />
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-black mb-6 uppercase tracking-tighter">{section.title}</h2>
                <p className="text-black/70 text-2xl mb-10 font-medium">{section.content}</p>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-3 bg-black text-white px-12 py-6 rounded-full text-xl font-bold hover:scale-105 transition-transform"
                >
                  Consult Now & Transform Your Life <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            </section>
          );
        }

        return null;
      })}

      {/* Featured Blog Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-24 bg-[#0A0A0A]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">Latest Insights</h2>
                <p className="text-white/50 text-xl">Explore our latest thoughts and wisdom.</p>
              </div>
              <Link to="/blog" className="hidden md:flex items-center gap-2 text-[#D4AF37] font-bold hover:gap-4 transition-all uppercase tracking-widest text-sm">
                View All Posts <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10">
                    <img 
                      src={post.image || `https://picsum.photos/seed/${post.id}/800/500`} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/30 uppercase tracking-widest mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(post.date).toLocaleDateString()}</span>
                    <span className="text-[#D4AF37]">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-[#D4AF37] transition-colors">{post.title}</h3>
                  <Link to={`/blog/${post.slug}`} className="text-sm font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-widest">
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <Link to="/blog" className="md:hidden mt-12 flex items-center justify-center gap-2 text-[#D4AF37] font-bold">
              View All Posts <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
