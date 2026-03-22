import { usePageContent } from '../hooks/usePageContent';
import { PageHero } from '../components/PageHero';
import { motion } from 'motion/react';
import { Globe, MapPin, Video } from 'lucide-react';

export function Destinations() {
  const { content, loading } = usePageContent('destinations');

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!content) return <div className="h-screen flex items-center justify-center">Page not found</div>;

  return (
    <div>
      <PageHero {...content.hero} />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
              { title: 'India', icon: MapPin, desc: 'Our spiritual roots and headquarters.' },
              { title: 'USA & UK', icon: Globe, desc: 'Extensive client base across North America and Europe.' },
              { title: 'Global Virtual', icon: Video, desc: 'Consultations available via HD video calls anywhere.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/10 text-center"
              >
                <item.icon className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            {content.sections.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20 text-center"
              >
                <h2 className="text-4xl font-bold mb-8">{section.title}</h2>
                <p className="text-xl text-white/70 leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
