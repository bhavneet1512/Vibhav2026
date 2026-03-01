'use client';

import React, { useEffect, useState } from 'react';
import { HexagonCanvas } from './HexagonCanvas';
import { HexagonNavigation } from './HexagonNavigation';
import { HexagonErrorBoundary } from './HexagonErrorBoundary';
import { useScrollProgress } from './hooks/useScrollProgress';
import SocialLinks from '../SocialMedia';
import Typewriter from 'typewriter-effect';
import { FaStar } from 'react-icons/fa';
import './styles/hexagon.css';

/**
 * HexagonContent - Main wrapper for hexagon landing experience
 * Manages scroll state and coordinates animations across child components
 */
export default function HexagonContent() {
  const { scrollProgress, scrollPhase } = useScrollProgress();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Prevent hydration mismatch
  }

  return (
    <HexagonErrorBoundary>
      <div className="relative w-full">
        {/* Hero Section with Hexagons */}
        <header className="hexagon-hero-section">
        {/* Background Image */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XSV8Jth9k7VNn6vsaS0a9prDGZkZt0.png"
          alt="Background"
          className="hexagon-background-image"
        />

        {/* Gradient Overlay */}
        <div className="hexagon-overlay" />

        {/* 3D Canvas */}
        <div className="hexagon-canvas-container">
          <HexagonCanvas scrollProgress={scrollProgress} scrollPhase={scrollPhase} />
        </div>

        {/* Content Overlay */}
        <div className="hexagon-content">
          {/* Logo */}
          <div className="hexagon-logo text-shadow">V</div>

          {/* Team Vibhav Title */}
          <h1 className="hexagon-title">TEAM VIBHAV</h1>

          {/* Divider Line */}
          <div className="w-[60%] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />

          {/* Typewriter Tagline */}
          <div className="hexagon-tagline">
            <Typewriter
              options={{ loop: true }}
              onInit={(typewriter) => {
                typewriter
                  .typeString('Beyond the Infinity....')
                  .pauseFor(1000)
                  .deleteAll()
                  .typeString('अनंत से भी आगे....')
                  .pauseFor(1000)
                  .start();
              }}
            />
          </div>

          {/* Star Rating */}
          <div className="flex text-2xl justify-center items-center mt-6 mb-6">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="mx-2 mt-2" style={{ color: '#00D9FF' }} />
            ))}
            <FaStar
              className="animate-pulse"
              style={{ color: '#D946EF', marginLeft: '0.5rem', marginTop: '0.5rem' }}
            />
          </div>

          {/* Social Links */}
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        {/* Navigation scattered in hexagons */}
        <HexagonNavigation />
      </header>

        {/* Spacer for additional content */}
        <div className="w-full h-screen bg-gradient-to-b from-[#0a0e27] to-[#1a0f2e]" />
      </div>
    </HexagonErrorBoundary>
  );
}
