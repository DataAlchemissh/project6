import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { BlogPost } from '../types';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export function BlogPostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      const q = query(collection(db, 'posts'), where('slug', '==', slug), limit(1));
      const snap = await getDocs(q);
      if (!snap.empty) {
        setPost({ id: snap.docs[0].id, ...snap.docs[0].data() } as BlogPost);
      }
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!post) return <div className="h-screen flex items-center justify-center">Post not found</div>;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-[#D4AF37] transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-6 text-white/30 text-xs uppercase tracking-widest mb-6">
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(post.date).toLocaleDateString()}</span>
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
            <span className="text-[#D4AF37]">{post.category}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-12 leading-tight">{post.title}</h1>
          
          <div className="aspect-video rounded-[2rem] overflow-hidden mb-16 border border-white/10">
            <img 
              src={post.image || `https://picsum.photos/seed/${post.id}/1200/800`} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
