'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Creates a hexagon geometry with proper UV mapping for texture
 */
const createTexturedHexagonGeometry = (radius = 1) => {
  const geometry = new THREE.BufferGeometry();
  const vertices = [];
  const uvs = [];

  // Create hexagon vertices
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    vertices.push(x, y, 0);
    
    // UV coordinates for texture mapping
    const u = (Math.cos(angle) + 1) / 2;
    const v = (Math.sin(angle) + 1) / 2;
    uvs.push(u, v);
  }

  // Center vertex
  vertices.push(0, 0, 0);
  uvs.push(0.5, 0.5);

  const indices = [];
  const centerIdx = 6;

  for (let i = 0; i < 6; i++) {
    indices.push(i, (i + 1) % 6, centerIdx);
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
  geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));
  geometry.computeVertexNormals();

  return geometry;
};

/**
 * 3D Hexagon with image texture and interactive features
 */
export const HexagonImageCard3D = ({ 
  position, 
  rotation, 
  scale = 1,
  imageUrl, 
  onHover,
  scrollProgress
}) => {
  const meshRef = useRef();
  const [texture, setTexture] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const geometry = React.useMemo(() => createTexturedHexagonGeometry(1), []);

  // Load texture
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      imageUrl,
      (loadedTexture) => {
        loadedTexture.magFilter = THREE.LinearFilter;
        loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
        setTexture(loadedTexture);
      },
      undefined,
      (error) => {
        console.error('Error loading texture:', error);
      }
    );
  }, [imageUrl]);

  const material = texture
    ? new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.2,
        roughness: 0.7,
        emissive: isHovered ? new THREE.Color('#00D9FF') : new THREE.Color('#000000'),
        emissiveIntensity: isHovered ? 0.3 : 0,
      })
    : new THREE.MeshPhongMaterial({
        color: '#333333',
        emissive: '#111111',
      });

  // Animation frame updates
  useFrame(() => {
    if (meshRef.current) {
      if (isHovered) {
        meshRef.current.rotation.x += 0.005;
        meshRef.current.rotation.y += 0.008;
      } else {
        // Gentle idle rotation
        meshRef.current.rotation.y += 0.001;
      }

      // Floating animation based on scroll
      meshRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.01;
    }
  });

  const handlePointerEnter = () => {
    setIsHovered(true);
    if (onHover) onHover(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (onHover) onHover(false);
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale * (isHovered ? 1.15 : 1)}
      geometry={geometry}
      material={material}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      castShadow
      receiveShadow
    >
      {/* Outline */}
      <lineSegments>
        <edgeGeometry attach="geometry" args={[geometry]} />
        <lineBasicMaterial
          attach="material"
          color={isHovered ? '#00D9FF' : '#D946EF'}
          opacity={isHovered ? 1 : 0.6}
          transparent
          linewidth={2}
        />
      </lineSegments>
    </mesh>
  );
};

/**
 * Wrapper component for batch rendering multiple hexagon cards
 */
export const HexagonCardGrid = ({ 
  images = [], 
  gridPositions = [],
  scrollProgress = 0,
  onCardHover 
}) => {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      // Slow rotation of entire grid
      groupRef.current.rotation.z += 0.0002;
    }
  });

  return (
    <group ref={groupRef}>
      {images.map((image, idx) => {
        const position = gridPositions[idx] || [0, 0, 0];
        const rotation = [
          Math.random() * 0.3,
          Math.random() * Math.PI * 2,
          Math.random() * 0.3,
        ];

        return (
          <HexagonImageCard3D
            key={`${image.id}-${idx}`}
            position={position}
            rotation={rotation}
            scale={1 + scrollProgress * 0.5}
            imageUrl={image.url}
            onHover={(isHovered) => {
              if (onCardHover) onCardHover(image.id, isHovered);
            }}
            scrollProgress={scrollProgress}
          />
        );
      })}
    </group>
  );
};

export default HexagonImageCard3D;
