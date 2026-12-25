import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const scrollBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;

      if (scrollBottom && sectionIds.length) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const probeDocY = scrollY + 220;
      let current = sectionIds[0] || 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const absTop = el.getBoundingClientRect().top + scrollY;
        if (absTop <= probeDocY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds]);

  return [activeId, setActiveId];
}
