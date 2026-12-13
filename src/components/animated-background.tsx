"use client";

import React, { useEffect, useState } from 'react';

const AnimatedBackground = () => {
  const [particles, setParticles] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const particleCount = window.innerWidth < 768 ? 18 : 50;
    const newParticles = Array.from({ length: particleCount }, (_, i) => (
      <div
        key={i}
        className="particle"
        style={{
          left: `${Math.random() * 100}%`,
          width: `${Math.random() * 4 + 2}px`,
          height: `${Math.random() * 4 + 2}px`,
          animationDelay: `${Math.random() * 20}s`,
          animationDuration: `${Math.random() * 10 + 15}s`,
        }}
      />
    ));
    setParticles(newParticles);
  }, []);

  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="floating-particles">{particles}</div>
    </div>
  );
};

export default AnimatedBackground;
