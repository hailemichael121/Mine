import { useState, useEffect, useCallback, RefObject } from "react";
import { useSpring, useMotionValue } from "framer-motion";

interface TiltOptions {
  maxRotation?: number; // max tilt degrees (default: 7)
}

export function useTilt(ref: RefObject<HTMLElement | null>, options: TiltOptions = {}) {
  const maxRotation = options.maxRotation ?? 0; // Disabled hover wiggle

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(rawY, { stiffness: 150, damping: 18 });

  const [pointerPos, setPointerPos] = useState({ x: 50, y: 50 });
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    // Disable on touch devices or if reduced motion is preferred
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isTouch || prefersReducedMotion) {
      setIsSupported(false);
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current || !isSupported) return;

      const rect = ref.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const px = (mouseX / width) * 100;
      const py = (mouseY / height) * 100;
      setPointerPos({ x: px, y: py });

      const normX = (mouseX / width - 0.5) * 2;
      const normY = (mouseY / height - 0.5) * 2;

      rawX.set(-normY * maxRotation);
      rawY.set(normX * maxRotation);
    },
    [ref, isSupported, maxRotation, rawX, rawY],
  );

  const handleMouseLeave = useCallback(() => {
    if (!isSupported) return;
    rawX.set(0);
    rawY.set(0);
    setPointerPos({ x: 50, y: 50 });
  }, [isSupported, rawX, rawY]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isSupported) return;

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, isSupported, handleMouseMove, handleMouseLeave]);

  return { rotateX, rotateY, pointerPos, isSupported };
}
