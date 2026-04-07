import React, { useState, useEffect, useRef } from 'react';
import {
  motion, useSpring, useMotionValue, useTransform,
} from 'framer-motion';

function InteractiveRobot() {
  const [isHovered, setIsHovered] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() => (
    typeof window !== 'undefined' ? window.innerWidth : 1440
  ));
  const containerRef = useRef(null);

  // Mouse tracking for "look at" behavior
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for eye and assembly movement
  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const isTablet = viewportWidth <= 1024;
  const isPhone = viewportWidth <= 640;
  const responsiveValue = (phoneValue, tabletValue, desktopValue) => {
    if (isPhone) return phoneValue;
    if (isTablet) return tabletValue;
    return desktopValue;
  };
  const tiltRange = responsiveValue(8, 10, 15);
  const pupilTravel = responsiveValue(5, 6, 8);

  // 3D Tilt transforms
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltRange, -tiltRange]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltRange, tiltRange]);
  const pupilX = useTransform(smoothX, [-0.5, 0.5], [-pupilTravel, pupilTravel]);
  const pupilY = useTransform(smoothY, [-0.5, 0.5], [-pupilTravel, pupilTravel]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate normalized offset from center of screen (-0.5 to 0.5)
      const offX = (e.clientX / window.innerWidth) - 0.5;
      const offY = (e.clientY / window.innerHeight) - 0.5;

      mouseX.set(offX);
      mouseY.set(offY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const robotSize = responsiveValue(108, 136, 180);
  const robotInset = responsiveValue(12, 18, 30);
  const shellInset = responsiveValue(14, 16, 20);
  const glowSize = responsiveValue(38, 48, 60);
  const eyeSize = responsiveValue(52, 62, 80);
  const pupilSize = responsiveValue(26, 32, 40);
  const irisSize = responsiveValue(10, 11, 12);
  const dataNodeSize = responsiveValue(5, 6, 6);
  const hudOffset = robotSize + 10;

  return (
    <div
      ref={containerRef}
      className="robot-companion"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'fixed',
        bottom: `${robotInset}px`,
        right: `${robotInset}px`,
        zIndex: 9999,
        cursor: 'grab',
        perspective: '1200px',
        pointerEvents: 'auto',
      }}
    >
      <motion.div
        style={{
          width: `${robotSize}px`,
          height: `${robotSize}px`,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          position: 'relative',
        }}
        animate={{
          y: [0, isPhone ? -8 : -15, 0],
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {/* Holographic Sphere / Glass Body */}
        <div style={{
          position: 'absolute',
          inset: `${shellInset}px`,
          background: 'rgba(34, 211, 238, 0.05)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: 'inset 0 0 30px rgba(34, 211, 238, 0.2), 0 10px 40px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          opacity: 0.9,
        }}
        >
          {/* Inner Glowing Core */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.1, 1] : 1,
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: `${glowSize}px`,
              height: `${glowSize}px`,
              background: 'radial-gradient(circle, #00e5cc 0%, transparent 70%)',
              borderRadius: '50%',
              position: 'absolute',
              filter: 'blur(10px)',
            }}
          />

          {/* Central AI Eye */}
          <div style={{
            width: `${eyeSize}px`,
            height: `${eyeSize}px`,
            background: 'rgba(11, 14, 26, 0.8)',
            borderRadius: '50%',
            border: '2px solid rgba(34, 211, 238, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 2,
          }}
          >
            {/* Pupil Container */}
            <motion.div
              style={{
                width: `${pupilSize}px`,
                height: `${pupilSize}px`,
                background: '#000',
                borderRadius: '50%',
                border: '1px solid rgba(0, 229, 204, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                x: pupilX,
                y: pupilY,
              }}
            >
              <div style={{
                width: `${irisSize}px`,
                height: `${irisSize}px`,
                background: '#00e5cc',
                borderRadius: '50%',
                boxShadow: '0 0 15px #00e5cc',
              }}
              />
            </motion.div>

            {/* Scanning Laser Line */}
            <motion.div
              animate={{ y: [-30, 30, -30] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '1px',
                background: 'rgba(0, 225, 204, 0.5)',
                boxShadow: '0 0 10px #00e5cc',
                zIndex: 3,
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>

        {/* Orbitals */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 8 + ring * 2, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: `${Math.max(2, 10 - (ring * (isPhone ? 3 : 5)))}px`,
              border: `1px solid rgba(34, 211, 238, ${0.4 / ring})`,
              borderRadius: '50%',
              borderTopColor: '#ffb347',
              borderBottomColor: '#00e5cc',
              opacity: 0.6,
            }}
          />
        ))}

        {/* Floating Data Nodes */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: isPhone ? '-4px' : '-10px',
            pointerEvents: 'none',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '0',
            left: '50%',
            width: `${dataNodeSize}px`,
            height: `${dataNodeSize}px`,
            background: '#ff4d6d',
            borderRadius: '50%',
            boxShadow: '0 0 8px #ff4d6d',
          }}
          />
        </motion.div>
      </motion.div>

      {/* HUD Info / Status */}
      {!isTablet && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{
            opacity: isHovered ? 0.9 : 0,
            x: isHovered ? 0 : 20,
          }}
          style={{
            position: 'absolute',
            top: '20px',
            right: `${hudOffset}px`,
            background: 'rgba(11, 14, 26, 0.85)',
            backdropFilter: 'blur(4px)',
            color: '#00e5cc',
            padding: '12px 20px',
            borderRadius: '12px 12px 0 12px',
            fontSize: '0.75rem',
            border: '1px solid rgba(0, 229, 204, 0.3)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
            fontFamily: 'var(--font-mono)',
            minWidth: '160px',
          }}
        >
          <div style={{ borderBottom: '1px solid rgba(0,225,204,0.2)', paddingBottom: '5px', marginBottom: '5px' }}>
            SYSTEM STATUS:
            {' '}
            <span style={{ color: '#fff' }}>ACTIVE</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem' }}>
            &gt; PROXIMITY SENSOR ON
            <br />
            &gt; NEURAL LINK SYNCED
            <br />
            &gt; GREETING SEQUENCE READY
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default InteractiveRobot;
