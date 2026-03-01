/**
 * Configuration for Hexagon Landing Experience
 */

// Color palette
export const COLORS = {
  primary: '#00D9FF',      // Cyan
  secondary: '#D946EF',    // Purple
  dark: '#0a0e27',         // Very dark blue
  darkMid: '#1a0f2e',      // Dark blue
  darkLight: '#2d0f3d',    // Dark purple
  black: '#000000',
};

// Gallery configuration
export const GALLERY_CONFIG = {
  totalSections: 3,
  hexagonSize: {
    hero: 1,
    transition: 1.5,
    gallery: 2.5,
  },
  scrollThresholds: {
    hero: { start: 0, end: 0.3 },
    transition: { start: 0.3, end: 0.7 },
    gallery: { start: 0.7, end: 1 },
  },
};

// Navigation items
export const NAV_ITEMS = [
  { label: 'Home', href: '#home', position: { top: '15%', left: '5%' } },
  { label: 'Projects', href: '/projects', position: { top: '20%', right: '8%' } },
  { label: 'Work', href: '/work', position: { bottom: '25%', left: '10%' } },
  { label: 'Team', href: '/team', position: { bottom: '20%', right: '10%' } },
  { label: 'Contact', href: '#contact', position: { top: '8%', left: '50%', transform: 'translateX(-50%)' } },
];

// Camera settings
export const CAMERA_CONFIG = {
  hero: {
    position: [0, 0, 15],
    fov: 75,
  },
  transition: {
    position: [0, 3, 7],
    fov: 75,
  },
  gallery: {
    position: [0, 5, 12],
    fov: 75,
  },
};

// Lighting configuration
export const LIGHTING_CONFIG = {
  ambient: {
    intensity: 0.6,
  },
  mainLight: {
    position: [10, 10, 10],
    intensity: 0.8,
    color: '#ffffff',
  },
  accentLight1: {
    position: [-10, -10, 10],
    intensity: 0.5,
    color: '#D946EF',
  },
  accentLight2: {
    position: [0, -10, 10],
    intensity: 0.5,
    color: '#00D9FF',
  },
};

export default {
  COLORS,
  GALLERY_CONFIG,
  NAV_ITEMS,
  CAMERA_CONFIG,
  LIGHTING_CONFIG,
};
