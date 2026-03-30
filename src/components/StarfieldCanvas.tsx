import { useEffect, useRef } from 'react';
import styles from './StarfieldCanvas.module.css';

type StarfieldCanvasProps = {
  reducedMotion: boolean;
};

type Star = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
};

export function StarfieldCanvas({ reducedMotion }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return undefined;
    }

    let animationFrame = 0;
    const stars: Star[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      const bounds = canvas.getBoundingClientRect();
      canvas.width = bounds.width * ratio;
      canvas.height = bounds.height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const starCount = Math.min(220, Math.floor((bounds.width * bounds.height) / 8200));
      stars.length = 0;

      for (let index = 0; index < starCount; index += 1) {
        stars.push({
          x: Math.random() * bounds.width,
          y: Math.random() * bounds.height,
          radius: Math.random() * 1.4 + 0.35,
          speed: reducedMotion ? 0 : Math.random() * 0.22 + 0.04,
          alpha: Math.random() * 0.65 + 0.25,
        });
      }
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        star.y += star.speed;
        if (star.y > height + 3) {
          star.y = -3;
          star.x = Math.random() * width;
        }

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        context.fill();
      }

      if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const deferredStart = window.setTimeout(() => {
      resize();
      draw();
    }, 140);

    window.addEventListener('resize', resize);

    return () => {
      window.clearTimeout(deferredStart);
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
