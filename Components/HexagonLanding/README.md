# Hexagon Landing Experience

An immersive 3D hexagon-based landing page with scroll-triggered animations using React Three Fiber (R3F) and Three.js.

## Features

- **3D Hexagon Grid**: Dynamic hexagon geometry rendered in WebGL
- **Scroll-Triggered Animations**: Smooth transitions through multiple scroll phases
- **Interactive 3D Gallery**: Hexagon-shaped image cards with hover effects
- **Responsive Design**: Mobile-friendly with fallback UI
- **Error Handling**: Graceful degradation when WebGL is unavailable

## File Structure

```
HexagonLanding/
├── HexagonContent.jsx              # Main wrapper component
├── HexagonCanvas.jsx               # 3D canvas with hexagon grid
├── HexagonNavigation.jsx           # Navigation items scattered in hexagons
├── PhotoGallerySection.jsx         # Photo gallery with 3D display
├── HexagonImageCard3D.jsx          # Enhanced 3D image card component
├── HexagonImageMask.jsx            # Hexagon image clipping utility
├── HexagonErrorBoundary.jsx        # Error handling boundary
├── config.js                       # Configuration constants
├── hooks/
│   ├── useScrollProgress.js        # Custom scroll tracking hook
│   └── useHexagonStore.js          # Global state management
├── styles/
│   └── hexagon.css                 # Component styles
├── index.js                        # Barrel export
└── README.md                       # This file
```

## Usage

### Basic Implementation

```jsx
import HexagonContent from './Components/HexagonLanding/HexagonContent';
import PhotoGallerySection from './Components/HexagonLanding/PhotoGallerySection';
import { useScrollProgress } from './Components/HexagonLanding/hooks/useScrollProgress';

export default function Home() {
  const { scrollProgress } = useScrollProgress();

  return (
    <main>
      <HexagonContent />
      <PhotoGallerySection scrollProgress={scrollProgress} />
    </main>
  );
}
```

## Components

### HexagonContent
Main hero section wrapper with 3D hexagon grid, navigation, and branding.

**Props**: None (uses context internally)

**Features**:
- Background image integration
- Team branding display
- Typewriter animation
- Social links integration
- Navigation hexagons

### PhotoGallerySection
Gallery section with 3D hexagon image cards.

**Props**:
- `scrollProgress` (number): Current scroll progress (0-1)

**Features**:
- Black background section
- 3D hexagon image cards
- Interactive hover effects
- Gallery grid below with CSS-masked hexagons

### HexagonCanvas
Three.js canvas rendering the hexagon grid.

**Props**:
- `scrollProgress` (number): Scroll percentage
- `scrollPhase` (string): Current phase ('hero', 'transition', or 'gallery')

**Features**:
- Dynamic camera animation
- Hexagon grid scaling
- Phase-based color transitions

## Hooks

### useScrollProgress
Tracks scroll progress and determines current scroll phase.

```jsx
const { scrollProgress, scrollPhase } = useScrollProgress();
// scrollProgress: 0-1
// scrollPhase: 'hero' | 'transition' | 'gallery'
```

### useHexagonStore
Context-based state management for hexagon animations.

```jsx
const { 
  scrollProgress,
  scrollPhase,
  hexagonScale,
  cameraPosition,
  updateScroll
} = useHexagonStore();
```

## Customization

### Colors
Edit `config.js` to change color scheme:

```js
export const COLORS = {
  primary: '#00D9FF',      // Cyan
  secondary: '#D946EF',    // Purple
  // ... more colors
};
```

### Gallery Images
Update `GALLERY_IMAGES` array in `PhotoGallerySection.jsx`:

```jsx
const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'image-url.jpg',
    title: 'Project Title',
  },
  // ... more images
];
```

### Navigation Items
Modify `NAV_ITEMS` in `config.js`:

```js
export const NAV_ITEMS = [
  { label: 'Home', href: '#home', position: { top: '15%', left: '5%' } },
  // ... more items
];
```

## Scroll Phases

The experience has three distinct scroll phases:

1. **Hero Phase** (0-30%): Initial 3D hexagon grid with branding
2. **Transition Phase** (30-70%): Hexagons scale and transition to background
3. **Gallery Phase** (70-100%): Photo gallery with enlarged hexagon cards

## Performance Optimization

- **Instanced Rendering**: Hexagons use optimized geometry
- **Frustum Culling**: Off-screen elements are hidden
- **Level of Detail**: Geometry complexity adjusts based on distance
- **WebGL Antialiasing**: Hardware-accelerated rendering

## Browser Compatibility

Requires WebGL 2.0 support:
- Chrome/Edge: ✓
- Firefox: ✓
- Safari: ✓ (12.2+)
- Mobile: ✓ (with WebGL support)

## Troubleshooting

### Canvas not rendering
- Ensure WebGL is enabled in browser
- Check browser console for errors
- Verify Three.js version compatibility

### Images not loading
- Check image URLs are accessible
- Verify CORS headers if using external images
- Use `createHexagonTexture()` for advanced image processing

### Performance issues
- Reduce number of hexagons
- Decrease geometry complexity
- Enable WebGL compression

## Dependencies

- `react-three-fiber`: ^6.0.13
- `three`: ^0.162.0
- `@react-three/drei`: ^9.88.0+

## Future Enhancements

- [ ] Particle effects for scroll transitions
- [ ] Click interactions for navigation items
- [ ] Mobile-optimized hexagon grid
- [ ] Sound effects for interactions
- [ ] Analytics tracking
