import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { BlogPost } from '../types';
import { PageHero } from '../components/PageHero';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div>
      <PageHero 
        title="Spiritual Insights" 
        subtitle="Explore our latest thoughts on astrology, numerology, and vastu." 
        backgroundImage="https://images.unsplash.com/photo-1532983330958-4b32bc9bb07d?auto=format&fit=crop&q=80&w=1920"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {posts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-8 border border-white/10 relative">
                  <img 
                    src={post.image || `https://picsum.photos/seed/${post.id}/800/500`} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                
                <div className="flex items-center gap-6 text-white/30 text-xs uppercase tracking-widest mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {post.author}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#D4AF37] transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-white/50 mb-6 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#D4AF37] group-hover:gap-4 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
