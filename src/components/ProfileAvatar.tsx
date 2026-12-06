import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ProfileAvatarProps {
  className?: string;
  textClassName?: string;
}

/**
 * Renders the portrait onto a protected <canvas> with no <img> tag or direct src URL in the DOM,
 * blocking right-click save, drag, and image selection, with an automatic ADR monogram fallback.
 */
export function ProfileAvatar({ className = '', textClassName = 'text-sm' }: ProfileAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    const drawProtectedPortrait = async () => {
      try {
        const res = await fetch('./profile.jpg', { cache: 'force-cache' });
        if (!res.ok) {
          if (active) setFailed(true);
          return;
        }

        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        const img = new Image();

        img.onload = () => {
          URL.revokeObjectURL(objectUrl);
          if (!active) return;

          const canvas = canvasRef.current;
          if (!canvas) return;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          const targetSize = 320;
          canvas.width = targetSize;
          canvas.height = targetSize;

          // Crop square with top-aligned framing (matching object-cover object-top)
          const cropSize = Math.min(img.naturalWidth, img.naturalHeight);
          const sx = (img.naturalWidth - cropSize) / 2;
          const sy = 0;

          ctx.clearRect(0, 0, targetSize, targetSize);
          ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, targetSize, targetSize);
        };

        img.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          if (active) setFailed(true);
        };

        img.src = objectUrl;
      } catch {
        if (active) setFailed(true);
      }
    };

    drawProtectedPortrait();

    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return (
      <div
        className={`flex select-none items-center justify-center bg-gradient-to-br from-sky-400/20 to-emerald-400/15 font-display font-bold tracking-wider text-white ${className} ${textClassName}`}
      >
        {PROFILE.initials}
      </div>
    );
  }

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`relative select-none ${className}`}
      style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
    >
      <canvas
        ref={canvasRef}
        aria-label={PROFILE.fullName}
        role="img"
        className="pointer-events-none block h-full w-full"
      />
      {/* Transparent interaction shield so inspect/right-click lands on an empty overlay */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-10 bg-transparent"
      />
    </div>
  );
}
