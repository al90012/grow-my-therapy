"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  className?: string;
  delay?: number; // ms
  duration?: number; // ms
  variant?: "fade-in" | "fade-in-up" | "scale-in" | "slide-in-right" | "slide-in-left" | "image-reveal";
  threshold?: number;
};

const Reveal = ({
  children,
  width = "fit-content",
  className = "",
  delay = 0,
  duration = 700,
  variant = "fade-in-up",
  threshold = 0.1,
}: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger once
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px", // Trigger when slightly inside viewport
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const getTransform = () => {
    switch (variant) {
      case "fade-in-up":
        return isVisible ? "translateY(0)" : "translateY(40px)";
      case "scale-in":
        return isVisible ? "scale(1)" : "scale(0.95)";
      case "slide-in-right":
        return isVisible ? "translateX(0)" : "translateX(-20px)";
      case "slide-in-left":
        return isVisible ? "translateX(0)" : "translateX(20px)";
      case "image-reveal":
         return isVisible ? "scale(1)" : "scale(1.1)"; // Transform handled in CSS mostly, but this sets base state
      default:
        return "none";
    }
  };

  const getOpacity = () => {
    if (variant === "image-reveal") return 1; // Always visible, just masked
    return isVisible ? 1 : 0;
  };

  const getClipPath = () => {
    if (variant === "image-reveal") {
       return isVisible ? "inset(0 0 0 0)" : "inset(100% 0 0 0)";
    }
    return "none";
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        width,
        transition: variant === "image-reveal" 
           ? `clip-path ${duration}ms cubic-bezier(0.77, 0, 0.175, 1), transform ${duration}ms ease-out`
           : `opacity ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1), transform ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
        transitionDelay: `${delay}ms`,
        opacity: getOpacity(),
        transform: getTransform(),
        clipPath: getClipPath(),
        willChange: "opacity, transform, clip-path",
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
