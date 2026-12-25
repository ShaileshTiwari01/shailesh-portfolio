import React, { useEffect, useState } from 'react';

export default function TypingBadge({ phrases }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setText(phrases[1] || phrases[0] || '');
      return undefined;
    }

    const currentPhrase = phrases[phraseIdx % phrases.length];
    let timeoutId;

    if (!isDeleting && text === currentPhrase) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    } else {
      const nextText = isDeleting
        ? currentPhrase.slice(0, text.length - 1)
        : currentPhrase.slice(0, text.length + 1);
      timeoutId = setTimeout(
        () => setText(nextText),
        isDeleting ? 45 : 75
      );
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, phraseIdx, phrases]);

  return (
    <div className="typing-badge" aria-live="polite">
      <span>{text}</span>
      <span className="typing-cursor" aria-hidden="true">_</span>
    </div>
  );
}
