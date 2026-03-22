import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { PageContent } from '../types';

export function usePageContent(pageId: string) {
  const [content, setContent] = useState<PageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'pages', pageId), (doc) => {
      if (doc.exists()) {
        setContent({ id: doc.id, ...doc.data() } as PageContent);
      } else {
        setError('Page not found');
      }
      setLoading(false);
    }, (err) => {
      console.error(err);
      setError(err.message);
      setLoading(false);
    });

    return unsub;
  }, [pageId]);

  return { content, loading, error };
}
