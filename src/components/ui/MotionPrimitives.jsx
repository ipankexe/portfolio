import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

/**
 * Interactive 3D tilt frame with pointer-tracking specular sheen.
 * Automatically flattens when reduced motion is preferred or on non-pointer devices.
 */
export const TiltGlassFrame = ({ children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 26, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 26, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const glareBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 36%, transparent 72%)`
  );

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    rawX.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    rawY.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full flex justify-center lg:justify-end">
      <motion.div
        ref={containerRef}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') setIsHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative will-change-transform ${className}`}
      >
        {children}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
          />
        )}
      </motion.div>
    </div>
  );
};

/**
 * Architectural surface card with pointer-tracking specular edge sheen (no heavy backdrop blur).
 */
export const SpotlightSurface = ({ children, className = '', as = 'div', ...props }) => {
  const prefersReducedMotion = useReducedMotion();
  const surfaceRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 0, active: false });

  const Component = as;

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = surfaceRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  return (
    <Component
      ref={surfaceRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      style={
        !prefersReducedMotion && coords.active
          ? {
              '--spot-x': `${coords.x.toFixed(1)}%`,
              '--spot-y': `${coords.y.toFixed(1)}%`,
            }
          : undefined
      }
      data-spot-active={coords.active ? 'true' : 'false'}
      className={`spotlight-surface relative ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Choreographed scroll-reveal wrapper with varied presets so sections do not share identical fade-ups.
 */
export const ScrollReveal = ({
  children,
  preset = 'rise',
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    rise: {
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0 },
    },
    slideLeft: {
      hidden: { opacity: 0, x: -24 },
      visible: { opacity: 1, x: 0 },
    },
    slideRight: {
      hidden: { opacity: 0, x: 24 },
      visible: { opacity: 1, x: 0 },
    },
    scaleSettle: {
      hidden: { opacity: 0, scale: 0.96, y: 16 },
      visible: { opacity: 1, scale: 1, y: 0 },
    },
  };

  const activeVariant = variants[preset] || variants.rise;

  return (
    <motion.div
      initial={activeVariant.hidden}
      whileInView={activeVariant.visible}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
