'use client';

import React from 'react';

/**
 * Error Boundary for Hexagon Landing Components
 * Provides fallback UI if 3D rendering fails
 */
export class HexagonErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[HexagonLanding] Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-screen bg-gradient-to-b from-[#0a0e27] to-[#1a0f2e] flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-3xl font-bold mb-4">Experience Unavailable</h2>
            <p className="text-lg mb-6 text-gray-300">
              The 3D hexagon experience requires WebGL support. Please try refreshing the page or use a different browser.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Error: {this.state.error?.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500 transition-all"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default HexagonErrorBoundary;
