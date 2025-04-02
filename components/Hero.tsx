import React from 'react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-40 md:opacity-50"></div>

      <main className="relative flex flex-col items-center text-center p-4 sm:p-6 md:p-10 rounded-lg w-11/12 md:w-3/4 lg:w-1/2">
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-6 font-bold text-white">Lakkam</h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-100">
          Find Local Businesses Near Tourist Attractions
        </h2>
        <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
          Discover hidden gems and support small businesses in your favorite travel destinations.
        </p>
      </main>
    </div>
  );
};

export default Hero;
