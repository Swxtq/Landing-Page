'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  glow: boolean;
}

export function Particles({ primaryColor }: { primaryColor: string }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 5 + 2,
      duration: Math.random() * 15 + 10,
      delay: 0,
      glow: Math.random() > 0.5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }

        @keyframes glow {
          0%, 100% {
            opacity: 0.4;
            filter: blur(1px);
            box-shadow: 0 0 8px currentColor, 0 0 16px currentColor;
          }
          50% {
            opacity: 1;
            filter: blur(1.5px);
            box-shadow: 0 0 16px currentColor, 0 0 32px currentColor, 0 0 48px currentColor;
          }
        }

        .particle {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          will-change: transform;
        }

        .particle.float {
          animation: float linear infinite;
        }

        .particle.glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>

      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`particle float ${particle.glow ? 'glow' : ''}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.glow ? primaryColor : `${primaryColor}80`,
            animation: `float ${particle.duration}s linear infinite`,
            animationDelay: `-${Math.random() * particle.duration}s`,
            opacity: particle.glow ? 0.6 : 0.3,
          }}
        />
      ))}
    </div>
  );
}
