import { doc, setDoc, getDoc, collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { INITIAL_PAGES, INITIAL_SERVICES, INITIAL_SETTINGS } from './constants';

export async function seedData() {
  const settingsRef = doc(db, 'settings', 'global');
  const settingsSnap = await getDoc(settingsRef);

  if (!settingsSnap.exists()) {
    console.log('Seeding initial data...');
    
    // Seed settings
    await setDoc(settingsRef, INITIAL_SETTINGS);

    // Seed pages
    for (const page of INITIAL_PAGES) {
      await setDoc(doc(db, 'pages', page.id), page);
    }

    // Seed services
    for (const service of INITIAL_SERVICES) {
      await setDoc(doc(db, 'services', service.id), service);
    }

    // Seed some sample blog posts
    const postsRef = collection(db, 'posts');
    const postsSnap = await getDocs(postsRef);
    if (postsSnap.empty) {
      await setDoc(doc(db, 'posts', 'sample-1'), {
        title: 'The Power of Vedic Astrology',
        slug: 'power-of-vedic-astrology',
        content: 'Vedic astrology is an ancient system that provides profound insights...',
        excerpt: 'Discover how ancient wisdom can guide your modern life.',
        image: 'https://images.unsplash.com/photo-1532983330958-4b32bc9bb07d?auto=format&fit=crop&q=80&w=800',
        date: new Date().toISOString(),
        category: 'Astrology',
        author: 'Expert Astrologer',
      });
    }
    
    console.log('Seeding complete.');
  }
}
