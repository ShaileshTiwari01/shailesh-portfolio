import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop({ onClick }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="floating-btn scroll-top-btn"
      onClick={onClick}
      aria-label="Scroll back to top"
      title="Back to top"
    >
      <ArrowUp size={20} strokeWidth={2.3} aria-hidden="true" />
    </button>
  );
}
