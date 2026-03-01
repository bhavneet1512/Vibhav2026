'use client';

import React, { useEffect, useRef } from 'react';

/**
 * HexagonImageMask - Clips an image into a hexagon shape
 * Uses SVG clipPath for clean, performant hexagon masking
 */
export const HexagonImageMask = ({ 
  imageUrl, 
  size = 200, 
  className = '' 
}) => {
  const maskId = `hexagon-mask-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`hexagon-image-mask ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ display: 'none' }}
      >
        <defs>
          <clipPath id={maskId}>
            <polygon points={`
              ${size * 0.5},0
              ${size * 1},${size * 0.25}
              ${size * 1},${size * 0.75}
              ${size * 0.5},${size}
              0,${size * 0.75}
              0,${size * 0.25}
            `} />
          </clipPath>
        </defs>
      </svg>

      <div
        style={{
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          width: `${size}px`,
          height: `${size}px`,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={imageUrl}
          alt="Gallery item"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    </div>
  );
};

/**
 * Creates a canvas-based hexagon texture from an image
 * Used for 3D hexagon rendering in Three.js
 */
export const createHexagonTexture = (imageUrl, size = 256) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      console.error('Failed to get canvas context');
      resolve(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      // Draw hexagon shape
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, size, size);

      // Create hexagon clipping path
      ctx.save();
      ctx.beginPath();
      
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const x = size / 2 + (size / 2) * Math.cos(angle);
        const y = size / 2 + (size / 2) * Math.sin(angle);
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      ctx.closePath();
      ctx.clip();

      // Draw image in center
      const scale = Math.max(size / img.width, size / img.height);
      const x = (size - img.width * scale) / 2;
      const y = (size - img.height * scale) / 2;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

      ctx.restore();

      resolve(canvas.toDataURL());
    };

    img.onerror = () => {
      console.error('Failed to load image:', imageUrl);
      resolve(null);
    };

    img.src = imageUrl;
  });
};

export default HexagonImageMask;
