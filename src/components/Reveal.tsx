"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const HIDDEN = "opacity-0 translate-y-2";
const SHOWN = "translate-y-0 transition-[opacity,transform] duration-[250ms] ease-out";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Anything already on screen stays put instead of animating in on load.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setHidden(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        setHidden(false);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`${hidden ? HIDDEN : SHOWN} ${className ?? ""}`}>
      {children}
    </div>
  );
}
