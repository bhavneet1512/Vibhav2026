'use client';

import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Creates a hexagon geometry (flat, 2D hexagon in 3D space)
 */
const createHexagonGeometry = (radius = 1) => {
  const geometry = new THREE.BufferGeometry();
  const vertices = [];
  
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    vertices.push(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0
    );
  }
  
  // Add center vertex for triangulation
  vertices.push(0, 0, 0);
  
  const indices = [];
  const centerIdx = 6;
  
  for (let i = 0; i < 6; i++) {
    indices.push(i, (i + 1) % 6, centerIdx);
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
  geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));
  geometry.computeVertexNormals();
  
  return geometry;
};

/**
 * Individual hexagon in the 3D scene
 */
const HexagonItem = ({ position, scale, opacity, color = '#00D9FF' }) => {
  const meshRef = useRef();
  const geometry = useMemo(() => createHexagonGeometry(1), []);
  
  const material = new THREE.MeshPhongMaterial({
    color: color,
    transparent: true,
    opacity: opacity * 0.6,
    emissive: color,
    emissiveIntensity: 0.3,
  });
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.002;
    }
  });
  
  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      geometry={geometry}
      material={material}
    >
      <lineSegments>
        <edgeGeometry attach="geometry" args={[geometry]} />
        <lineBasicMaterial attach="material" color={color} opacity={opacity} transparent />
      </lineSegments>
    </mesh>
  );
};

/**
 * Hexagon grid for the background
 */
const HexagonGrid = ({ scrollProgress, scrollPhase }) => {
  const gridRef = useRef();
  
  // Generate hexagon positions in a grid
  const hexagons = useMemo(() => {
    const hexagons = [];
    const spacing = 4;
    const gridSize = 6;
    
    for (let x = -gridSize; x <= gridSize; x++) {
      for (let y = -gridSize; y <= gridSize; y++) {
        const offsetX = (y % 2) * spacing * 0.5;
        hexagons.push({
          id: `${x}-${y}`,
          position: [x * spacing + offsetX, y * spacing * 0.866, -5 - Math.random() * 5],
          baseScale: 0.8 + Math.random() * 0.4,
        });
      }
    }
    return hexagons;
  }, []);
  
  // Determine colors based on scroll phase
  const getHexagonColor = (index) => {
    if (scrollPhase === 'hero') {
      return index % 2 === 0 ? '#00D9FF' : '#D946EF';
    }
    return scrollPhase === 'transition' ? '#00D9FF' : '#D946EF';
  };
  
  // Calculate opacity and scale based on scroll
  const getHexagonProps = (index) => {
    let opacity = 0.4 + Math.sin(scrollProgress * Math.PI + index * 0.5) * 0.3;
    let scale = 1;
    
    if (scrollPhase === 'transition') {
      scale = 1 + scrollProgress * 1.5;
    } else if (scrollPhase === 'gallery') {
      scale = 2.5 + (scrollProgress - 0.7) * 5;
    }
    
    return { opacity: Math.max(0.1, opacity), scale };
  };
  
  return (
    <group ref={gridRef}>
      {hexagons.map((hex, idx) => {
        const { opacity, scale } = getHexagonProps(idx);
        return (
          <HexagonItem
            key={hex.id}
            position={hex.position}
            scale={scale * hex.baseScale}
            opacity={opacity}
            color={getHexagonColor(idx)}
          />
        );
      })}
    </group>
  );
};

/**
 * Camera control based on scroll
 */
const CameraController = ({ scrollProgress, scrollPhase }) => {
  const { camera } = useThree();
  
  useFrame(() => {
    // Camera animation based on scroll phase
    if (scrollPhase === 'hero') {
      camera.position.z = 15;
      camera.position.y = 0;
    } else if (scrollPhase === 'transition') {
      const transitionProgress = (scrollProgress - 0.3) / 0.4;
      camera.position.z = 15 - transitionProgress * 8;
      camera.position.y = transitionProgress * 3;
    } else {
      camera.position.z = 7;
      camera.position.y = 3 + (scrollProgress - 0.7) * 2;
    }
  });
  
  return null;
};

/**
 * Main HexagonCanvas component
 */
export const HexagonCanvas = ({ scrollProgress, scrollPhase }) => {
  return (
    <Canvas
      className="hexagon-canvas"
      style={{ width: '100%', height: '100%' }}
      camera={{
        position: [0, 0, 15],
        fov: 75,
        aspect: typeof window !== 'undefined' ? window.innerWidth / window.innerHeight : 1,
        near: 0.1,
        far: 1000,
      }}
      gl={{
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: false,
      }}
    >
      <color attach="background" args={['#0a0e27']} />
      
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 10]} intensity={0.5} color="#D946EF" />
      
      <HexagonGrid scrollProgress={scrollProgress} scrollPhase={scrollPhase} />
      <CameraController scrollProgress={scrollProgress} scrollPhase={scrollPhase} />
    </Canvas>
  );
};
