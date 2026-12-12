"use client";

import { motion } from "framer-motion";
import { cn } from "@/components/ui";
import { useState, useEffect } from "react";

interface AnimatedBackgroundProps {
  className?: string;
  children?: React.ReactNode;
}

// Predefined particle data to avoid hydration issues
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  left: Math.random() * 100,
  top: Math.random() * 100,
  color: Math.random() > 0.5 ? '139, 92, 246' : '236, 72, 153',
  opacity: Math.random() * 0.4 + 0.1,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 3,
}));

export function AnimatedBackground({ className, children }: AnimatedBackgroundProps) {
  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
      {/* Base background */}
      <div className="absolute inset-0 bg-[#0F0F23]" />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%]"
      >
        <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-[#8B5CF6]/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[600px] h-[600px] bg-[#EC4899]/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[30%] w-[450px] h-[450px] bg-[#06B6D4]/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* Second layer - slower movement */}
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          rotate: [90, 0, 90],
          x: [0, -80, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%]"
      >
        <div className="absolute top-[30%] right-[30%] w-[400px] h-[400px] bg-[#7C3AED]/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-[30%] left-[20%] w-[500px] h-[500px] bg-[#A78BFA]/10 rounded-full blur-[120px]" />
        <div className="absolute top-[50%] left-[50%] w-[350px] h-[350px] bg-[#EC4899]/10 rounded-full blur-[90px]" />
      </motion.div>

      {/* Third layer - slowest movement */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, -60, 0],
          x: [0, 60, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%]"
      >
        <div className="absolute top-[60%] right-[20%] w-[300px] h-[300px] bg-[#06B6D4]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[40%] right-[40%] w-[400px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[110px]" />
      </motion.div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      {children && (
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Hero section specific animated background
 */
export function HeroAnimatedBackground({ children }: { children?: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F23] via-[#0F0F23] to-[#1a1a2e]" />

      {/* Animated gradient mesh */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
          <filter id="blur1">
            <feGaussianBlur in="SourceGraphic" stdDeviation="60" />
          </filter>
        </defs>

        <motion.g
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformOrigin: "center" }}
        >
          <ellipse
            cx="20%"
            cy="30%"
            rx="400"
            ry="300"
            fill="url(#gradient1)"
            filter="url(#blur1)"
          />
          <ellipse
            cx="80%"
            cy="70%"
            rx="350"
            ry="350"
            fill="url(#gradient2)"
            filter="url(#blur1)"
          />
        </motion.g>
      </svg>

      {/* Floating orbs */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[10%] w-64 h-64 bg-[#8B5CF6]/20 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-[#EC4899]/15 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[40%] right-[20%] w-72 h-72 bg-[#06B6D4]/15 rounded-full blur-[110px]"
      />

      {/* Small floating particles - only render on client to avoid hydration issues */}
      {mounted && (
        <div className="absolute inset-0">
          {PARTICLES.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                background: `rgba(${particle.color}, ${particle.opacity})`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.1, 0.6, 0.1],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      {children && (
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}
