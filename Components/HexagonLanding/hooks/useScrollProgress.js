import { useEffect, useState } from 'react';

/**
 * Custom hook to track scroll progress
 * Returns scroll percentage (0-1) based on viewport height and content height
 */
export const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollPhase, setScrollPhase] = useState('hero'); // 'hero', 'transition', 'gallery'

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const totalScroll = documentHeight - windowHeight;
      const currentScroll = window.scrollY;
      
      // Calculate progress as percentage (0-1)
      const progress = totalScroll > 0 ? currentScroll / totalScroll : 0;
      setScrollProgress(progress);

      // Determine scroll phase
      if (progress < 0.3) {
        setScrollPhase('hero');
      } else if (progress < 0.7) {
        setScrollPhase('transition');
      } else {
        setScrollPhase('gallery');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollProgress, scrollPhase };
};
