import React, { useEffect, useRef } from 'react';
import { publicUrl } from '../../../lib/publicUrl';

const motionQuery = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

/**
 * Cubo de vidro em loop atrás do hero. O fundo preto do vídeo some com
 * `mix-blend-mode: screen`; o zoom/parallax/fade no scroll vem de `--scroll`.
 * No celular e com movimento reduzido, mostra só o pôster.
 */
export const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia(motionQuery);
    let inView = true;

    const sync = () => {
      if (media.matches && inView) {
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });

    observer.observe(video);
    media.addEventListener('change', sync);
    sync();
    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="hero-video pointer-events-none absolute -right-[30%] top-10 aspect-video w-[150%] md:-right-[4%] md:top-20 md:w-[78%] xl:w-[64%]" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-video-media h-full w-full object-cover"
        poster={publicUrl('hero/hero-cube-poster.jpg')}
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src={publicUrl('hero/hero-cube.webm')} type="video/webm" />
        <source src={publicUrl('hero/hero-cube.mp4')} type="video/mp4" />
      </video>
    </div>
  );
};
