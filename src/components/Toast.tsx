"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface ToastProps {
  message: string;
  trigger: number;
}

export function Toast({ message, trigger }: ToastProps) {
  const toastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trigger || !toastRef.current) return;
    const el = toastRef.current;
    gsap.killTweensOf(el);
    const tl = gsap.timeline();
    tl.to(el, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }).to(el, {
      opacity: 0,
      y: 16,
      duration: 0.3,
      delay: 2,
    });
    return () => {
      tl.kill();
    };
  }, [trigger]);

  return (
    <div id="toast" ref={toastRef} role="status">
      {message}
    </div>
  );
}
