import { usePageContent } from '../hooks/usePageContent';
import { PageHero } from '../components/PageHero';
import { motion } from 'motion/react';

export function About() {
  const { content, loading } = usePageContent('about');

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!content) return <div className="h-screen flex items-center justify-center">Page not found</div>;

  return (
    <div>
      <PageHero {...content.hero} />
      
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4">
          {content.sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <h2 className="text-3xl font-bold mb-8 text-[#D4AF37]">{section.title}</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl text-white/70 leading-relaxed whitespace-pre-wrap">
                  {section.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
