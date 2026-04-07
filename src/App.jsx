import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveRobot from './components/InteractiveRobot';
import './index.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    // Apply theme class to body
    document.body.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // Porting the Reveal animation logic globally
    const reveal = () => {
      const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
      for (let i = 0; i < reveals.length; i += 1) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveals[i].classList.add('visible');
        }
      }
    };
    window.addEventListener('scroll', reveal);
    reveal(); // Initial check
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  useEffect(() => {
    // Custom cursor logic
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    const moveCursor = (e) => {
      if (dot) dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      if (ring) ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useEffect(() => {
    // Cinematic Earth background on the existing fixed canvas
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let rafId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];

    const earthTexture = document.createElement('canvas');
    const cloudTexture = document.createElement('canvas');

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const lerp = (a, b, t) => a + (b - a) * t;

    const waveNoise = (x, y, seed) => {
      const a = Math.sin((x * 0.024) + (y * 0.012) + (seed * 1.17));
      const b = Math.sin((x * 0.011) - (y * 0.021) + (seed * 2.37));
      const c = Math.cos((x * 0.018) + (y * 0.031) + (seed * 0.73));
      return ((a * 0.52) + (b * 0.31) + (c * 0.17) + 1) * 0.5;
    };

    const buildTextures = () => {
      const textureWidth = 720;
      const textureHeight = 360;
      earthTexture.width = textureWidth;
      earthTexture.height = textureHeight;
      cloudTexture.width = textureWidth;
      cloudTexture.height = textureHeight;

      const earthCtx = earthTexture.getContext('2d');
      const cloudCtx = cloudTexture.getContext('2d');
      if (!earthCtx || !cloudCtx) return;

      const earthImage = earthCtx.createImageData(textureWidth, textureHeight);
      const cloudImage = cloudCtx.createImageData(textureWidth, textureHeight);

      for (let y = 0; y < textureHeight; y += 1) {
        const lat = Math.abs(((y / textureHeight) * 2) - 1);
        for (let x = 0; x < textureWidth; x += 1) {
          const index = (y * textureWidth + x) * 4;
          const oceanNoise = waveNoise(x, y, 5.3);
          const landNoise = waveNoise(x + 180, y - 30, 9.8);
          const coastalNoise = waveNoise(x - 120, y + 170, 12.6);
          const cloudNoise = waveNoise(x + 210, y - 100, 22.2);

          const oceanDepth = clamp((oceanNoise * 0.85) - (lat * 0.22), 0, 1);
          let red = lerp(9, 54, oceanDepth);
          let green = lerp(34, 128, oceanDepth);
          let blue = lerp(72, 192, oceanDepth);

          const landMask = (landNoise * 0.7) + (coastalNoise * 0.3) - 0.58 - (lat * 0.08);
          if (landMask > 0) {
            const dryness = clamp((landMask * 1.7) + (lat * 0.55), 0, 1);
            red = lerp(38, 116, dryness);
            green = lerp(72, 126, dryness);
            blue = lerp(42, 78, dryness);
          }

          earthImage.data[index] = Math.round(red);
          earthImage.data[index + 1] = Math.round(green);
          earthImage.data[index + 2] = Math.round(blue);
          earthImage.data[index + 3] = 255;

          const cloudShape = clamp(((cloudNoise + (Math.sin((x * 0.02) + (y * 0.045)) * 0.08)) - 0.6) / 0.4, 0, 1);
          const cloudValue = Math.round(210 + (cloudShape * 45));
          cloudImage.data[index] = cloudValue;
          cloudImage.data[index + 1] = cloudValue;
          cloudImage.data[index + 2] = Math.round(cloudValue + 8);
          cloudImage.data[index + 3] = Math.round(cloudShape * 205);
        }
      }

      earthCtx.putImageData(earthImage, 0, 0);
      cloudCtx.putImageData(cloudImage, 0, 0);
    };

    const createStars = () => {
      const starCount = Math.max(95, Math.floor((width * height) / 13000));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.45 + (Math.random() * 1.25),
        alpha: 0.08 + (Math.random() * 0.24),
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + (Math.random() * 1.4),
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawWrappedTexture = (texture, centerX, centerY, radius, offset, alpha) => {
      const textureOffset = (offset % texture.width) / texture.width;
      const shift = textureOffset * radius * 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(texture, centerX - radius - shift, centerY - radius, radius * 2, radius * 2);
      ctx.drawImage(texture, centerX - radius - shift + (radius * 2), centerY - radius, radius * 2, radius * 2);
    };

    const render = (timestamp) => {
      const isLightTheme = document.body.classList.contains('light');
      ctx.clearRect(0, 0, width, height);

      // Background star field: tiny + dim so the scene stays clean.
      stars.forEach((star) => {
        const twinkle = 0.5 + (((Math.sin((timestamp * 0.001 * star.speed) + star.phase) + 1) * 0.5) * 0.5);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(204, 224, 255, ${star.alpha * twinkle})`;
        ctx.fill();
      });

      const radius = clamp(Math.min(width, height) * 0.42, 180, 420);
      const centerX = (width * 0.16) - (radius * 0.08);
      const centerY = (height * 0.66);
      const earthRotation = timestamp * 0.0021;
      const cloudRotation = timestamp * 0.00285;
      const baseAlpha = isLightTheme ? 0.1 : 0.2;

      // Subtle outer atmospheric glow.
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.04, 0, Math.PI * 2);
      const aura = ctx.createRadialGradient(centerX, centerY, radius * 0.75, centerX, centerY, radius * 1.08);
      aura.addColorStop(0, 'rgba(90, 150, 230, 0)');
      aura.addColorStop(0.82, isLightTheme ? 'rgba(114, 165, 230, 0.03)' : 'rgba(110, 170, 245, 0.08)');
      aura.addColorStop(1, 'rgba(90, 140, 230, 0)');
      ctx.fillStyle = aura;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.clip();

      drawWrappedTexture(earthTexture, centerX, centerY, radius, earthRotation, baseAlpha);
      drawWrappedTexture(cloudTexture, centerX, centerY, radius, cloudRotation, baseAlpha * 0.72);

      // Directional sunlight and terminator shadow.
      const sunlight = ctx.createRadialGradient(
        centerX - (radius * 0.74),
        centerY - (radius * 0.86),
        radius * 0.22,
        centerX,
        centerY,
        radius * 1.15,
      );
      sunlight.addColorStop(0, 'rgba(228, 241, 255, 0.22)');
      sunlight.addColorStop(0.45, 'rgba(145, 190, 245, 0.06)');
      sunlight.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sunlight;
      ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      const terminator = ctx.createLinearGradient(
        centerX - (radius * 0.3),
        centerY - (radius * 0.9),
        centerX + (radius * 1.05),
        centerY + (radius * 0.35),
      );
      terminator.addColorStop(0, 'rgba(0, 0, 0, 0)');
      terminator.addColorStop(0.52, 'rgba(0, 0, 0, 0.18)');
      terminator.addColorStop(0.74, 'rgba(0, 0, 0, 0.66)');
      terminator.addColorStop(1, 'rgba(0, 0, 0, 0.92)');
      ctx.fillStyle = terminator;
      ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      const limbLight = ctx.createRadialGradient(
        centerX - (radius * 0.92),
        centerY - (radius * 0.7),
        radius * 0.86,
        centerX - (radius * 0.88),
        centerY - (radius * 0.72),
        radius * 1.08,
      );
      limbLight.addColorStop(0, 'rgba(176, 216, 255, 0)');
      limbLight.addColorStop(0.86, 'rgba(148, 198, 255, 0.24)');
      limbLight.addColorStop(1, 'rgba(148, 198, 255, 0)');
      ctx.fillStyle = limbLight;
      ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    buildTextures();
    resize();
    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="site-container">
      <div id="cursor-dot" />
      <div id="cursor-ring" />
      <div className="planetary-bg-layer" aria-hidden="true">
        <div className="planetary-bg-image" />
      </div>
      <canvas id="particles-canvas" />

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <InteractiveRobot />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
