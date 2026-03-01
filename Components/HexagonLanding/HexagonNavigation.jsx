'use client';

import React from 'react';
import Link from 'next/link';

/**
 * HexagonNavigation - Navigation items scattered as hexagon buttons
 * Positioned absolutely in the hero section
 */
export const HexagonNavigation = () => {
  const navItems = [
    { label: 'Home', href: '#home', position: { top: '15%', left: '5%' } },
    { label: 'Projects', href: '/projects', position: { top: '20%', right: '8%' } },
    { label: 'Work', href: '/work', position: { bottom: '25%', left: '10%' } },
    { label: 'Team', href: '/team', position: { bottom: '20%', right: '10%' } },
    { label: 'Contact', href: '#contact', position: { top: '8%', left: '50%', transform: 'translateX(-50%)' } },
  ];

  return (
    <div className="hexagon-nav-container">
      {navItems.map((item, idx) => (
        <Link
          key={idx}
          href={item.href}
          className="hexagon-nav-item group"
          style={{
            ...item.position,
            transform: item.position.transform || 'none',
          }}
        >
          {/* Hexagon background */}
          <div className="absolute inset-0 hexagon-bg" />

          {/* Text label */}
          <span className="relative z-10 text-sm font-bold text-white px-4 py-2 text-center whitespace-nowrap">
            {item.label}
          </span>

          {/* Glow effect on hover */}
          <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-cyan-500" />
        </Link>
      ))}
    </div>
  );
};

/**
 * Hexagon Button Component (reusable)
 */
export const HexagonButton = ({ 
  label, 
  href, 
  onClick, 
  className = '',
  variant = 'primary' // 'primary' or 'secondary'
}) => {
  const baseClasses = 'relative px-6 py-3 font-bold text-white rounded-lg transition-all duration-300 overflow-hidden group';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:shadow-lg hover:shadow-cyan-500',
    secondary: 'border-2 border-cyan-500 hover:bg-cyan-500/10',
  };

  const content = (
    <>
      <span className="relative z-10">{label}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {content}
    </button>
  );
};

export default HexagonNavigation;
