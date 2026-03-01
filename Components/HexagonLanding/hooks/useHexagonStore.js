import { useContext, createContext, useState, useCallback } from 'react';

/**
 * Context for managing hexagon-related state across components
 */
export const HexagonContext = createContext();

export const HexagonProvider = ({ children }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollPhase, setScrollPhase] = useState('hero');
  const [hexagonScale, setHexagonScale] = useState(1);
  const [cameraPosition, setCameraPosition] = useState([0, 0, 15]);

  const updateScroll = useCallback((progress, phase) => {
    setScrollProgress(progress);
    setScrollPhase(phase);
    
    // Calculate hexagon scale based on scroll phase
    let scale = 1;
    if (phase === 'transition') {
      scale = 1 + progress * 2;
    } else if (phase === 'gallery') {
      scale = 3 + (progress - 0.7) * 5;
    }
    setHexagonScale(scale);
    
    // Update camera position based on scroll
    const camZ = 15 - progress * 8;
    const camY = progress * 5;
    setCameraPosition([0, camY, camZ]);
  }, []);

  return (
    <HexagonContext.Provider
      value={{
        scrollProgress,
        scrollPhase,
        hexagonScale,
        cameraPosition,
        updateScroll,
      }}
    >
      {children}
    </HexagonContext.Provider>
  );
};

export const useHexagonStore = () => {
  const context = useContext(HexagonContext);
  if (!context) {
    throw new Error('useHexagonStore must be used within HexagonProvider');
  }
  return context;
};
