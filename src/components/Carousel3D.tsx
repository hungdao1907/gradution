import { useEffect, useRef } from 'react';

const baseImages = [
  '/IMG_0148.jpg',
  '/IMG_0149.jpg',
  '/IMG_0150.jpg',
  '/IMG_0151.jpg',
  '/IMG_0152.jpg',
  '/IMG_0153.jpg',
];

const REPEAT = 3;
const BASE_HEIGHT = 300;
const AVG_RATIO = 1.45;
const SPEED = 0.15;
const RADIUS_RATIO = 0.45;
const PERSPECTIVE = 1300;
const RADIUS = PERSPECTIVE * RADIUS_RATIO;

export default function Carousel3D() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    // Clear and rebuild ring items
    ring.innerHTML = '';

    const allSrcs = Array(REPEAT).fill(baseImages).flat();
    const N = allSrcs.length;
    const avgWidth = BASE_HEIGHT * AVG_RATIO;

    allSrcs.forEach((src, i) => {
      const angle = (360 / N) * i;

      const item = document.createElement('div');
      item.className = 'ring-item';
      item.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        transform-style: preserve-3d;
        transform: rotateY(${angle}deg) translateZ(${-RADIUS}px);
      `;

      const img = document.createElement('img');
      img.src = src;
      img.style.cssText = `
        position: absolute;
        display: block;
        border-radius: 8px;
        object-fit: cover;
        box-shadow: 0 20px 40px rgba(0, 0, 0, .55);
        filter: brightness(.7) saturate(.9);
        backface-visibility: hidden;
        width: ${avgWidth}px;
        height: ${BASE_HEIGHT}px;
        left: ${-avgWidth / 2}px;
        top: ${-BASE_HEIGHT / 2}px;
      `;

      img.addEventListener('load', () => {
        const ratio = img.naturalWidth / img.naturalHeight || AVG_RATIO;
        const w = BASE_HEIGHT * ratio;
        img.style.width = w + 'px';
        img.style.left = (-w / 2) + 'px';
      });

      item.appendChild(img);
      ring.appendChild(item);
    });

    let ringAngle = 0;
    let animId: number;

    function tick() {
      ringAngle -= SPEED;
      ring!.style.transform = `rotateY(${ringAngle}deg)`;
      animId = requestAnimationFrame(tick);
    }
    animId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      ref={ringRef}
      className="marquee-track"
    />
  );
}
