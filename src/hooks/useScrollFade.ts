import { useEffect, useRef } from 'react';

/**
 * Expõe o progresso de saída da viewport (0 → 1) como a variável CSS `--scroll`
 * no elemento, sem re-render. O CSS decide o que fazer com ela.
 */
export const useScrollFade = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = node.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      node.style.setProperty('--scroll', progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
};
