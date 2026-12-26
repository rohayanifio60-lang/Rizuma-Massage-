import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className="fixed right-3 bottom-[68px] z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#14533D]/95 text-white shadow-md backdrop-blur-sm transition-transform duration-150 hover:bg-[#0F2E23] active:scale-95 md:right-6 md:bottom-6 md:h-12 md:w-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
};
