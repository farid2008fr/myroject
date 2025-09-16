
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        AI Background Remover
      </h1>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        Upload an image to magically remove the background. High-quality, transparent PNGs in seconds.
      </p>
    </header>
  );
};

export default Header;
