'use client';

import React, { useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HexagonImageMask } from './HexagonImageMask';
import { HexagonCardGrid } from './HexagonImageCard3D';
import './styles/hexagon.css';

/**
 * Sample gallery images - replace with actual gallery data
 */
const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop',
    title: 'Project 1',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
    title: 'Project 2',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=400&h=400&fit=crop',
    title: 'Project 3',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop',
    title: 'Project 4',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
    title: 'Project 5',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=400&h=400&fit=crop',
    title: 'Project 6',
  },
];



/**
 * Gallery 3D Canvas Scene
 */
const GalleryCanvas = ({ scrollProgress }) => {
  const gridPositions = [
    [-6, 0, 0],
    [-3, 2, -2],
    [0, 0, -3],
    [3, 2, -2],
    [6, 0, 0],
    [0, -4, 1],
  ];

  const [hoveredCard, setHoveredCard] = React.useState(null);

  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      camera={{
        position: [0, 0, 12],
        fov: 75,
        aspect: typeof window !== 'undefined' ? window.innerWidth / window.innerHeight : 1,
        near: 0.1,
        far: 1000,
      }}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <color attach="background" args={['#000']} />

      <ambientLight intensity={0.7} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00D9FF" />
      <pointLight position={[-10, -10, 10]} intensity={0.7} color="#D946EF" />
      <pointLight position={[0, -10, 10]} intensity={0.5} color="#00D9FF" />

      <HexagonCardGrid
        images={GALLERY_IMAGES}
        gridPositions={gridPositions}
        scrollProgress={Math.max(0, scrollProgress - 0.7) / 0.3}
        onCardHover={(cardId, isHovered) => {
          setHoveredCard(isHovered ? cardId : null);
        }}
      />
    </Canvas>
  );
};

/**
 * PhotoGallerySection - Main gallery component
 */
export const PhotoGallerySection = ({ scrollProgress }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <section className="photo-gallery-section">
      {/* Fixed canvas for 3D gallery */}
      <div className="gallery-canvas-container">
        <GalleryCanvas scrollProgress={scrollProgress} />
      </div>

      {/* Content overlay */}
      <div className="gallery-content">
        <h2 className="gallery-title">Reflections of Our Journey</h2>
        <p className="text-lg text-gray-300 mt-4 max-w-2xl">
          Explore the milestones and achievements that define Team Vibhav
        </p>
      </div>

      {/* Gallery grid below (interactive images) */}
      <div className="relative z-50 mt-[100vh] bg-black px-4 py-16">
        <h3 className="text-3xl font-bold text-white text-center mb-12">
          Gallery Highlights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {GALLERY_IMAGES.map((image) => (
            <div key={image.id} className="flex justify-center">
              <HexagonImageMask 
                imageUrl={image.url} 
                size={250}
                className="hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallerySection;
