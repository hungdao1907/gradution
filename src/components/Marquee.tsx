import { useEffect, useRef } from 'react';

const images = [
  '/IMG_0148.jpg',
  '/IMG_0149.jpg',
  '/IMG_0150.jpg',
  '/IMG_0151.jpg',
  '/IMG_0152.jpg',
  '/IMG_0153.jpg',
];

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Duplicate images enough times for seamless scroll
  const allImages = [...images, ...images, ...images, ...images];
  const SLIDE_W = 280;
  const GAP = 14;
  const STEP = SLIDE_W + GAP;
  const ONE_SET = images.length * STEP;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let offset = 0;
    const speed = 0.7;
    let animId: number;
    const sw = window.innerWidth;
    const cx = sw / 2;
    const slides = track.children;

    const loop = () => {
      offset -= speed;
      // Seamless reset when one full set has scrolled
      if (offset <= -ONE_SET) {
        offset += ONE_SET;
      }

      // Apply per-slide transforms directly on DOM (no React re-render)
      for (let i = 0; i < slides.length; i++) {
        const el = slides[i] as HTMLElement;
        const slideLeft = i * STEP + offset;
        const slideCenter = slideLeft + SLIDE_W / 2;
        const dist = slideCenter - cx;
        const absDist = Math.abs(dist);
        const norm = Math.min(absDist / (sw / 2), 1.3);

        // Concave: edges BIG, center SMALL
        const scale = 0.55 + norm * 0.55;
        // 3D tilt
        const rotateY = (dist / cx) * 42;
        // Opacity: bright at center, faded at edges
        const opacity = Math.max(0.12, 1 - norm * 0.88);
        // Push center back in Z
        const tz = -60 + norm * 60;

        el.style.transform = `translateX(${slideLeft}px) perspective(800px) scale(${scale}) rotateY(${rotateY}deg) translateZ(${tz}px)`;
        el.style.opacity = String(opacity);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [ONE_SET, STEP, SLIDE_W, allImages.length]);

  return (
    <div className="marquee-container">
      <div className="marquee-track-abs" ref={trackRef}>
        {allImages.map((src, i) => (
          <div key={i} className="marquee-slide-abs">
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
