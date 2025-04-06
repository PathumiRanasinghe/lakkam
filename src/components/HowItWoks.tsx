import React from 'react'
import { Search, MapPin, Star } from "lucide-react"

const HowItWorks = () => {
  return (
    <section className="min-h-screen py-16 md:py-24 lg:py-32 bg-gradient-to-br from-emerald-500 to-teal-500">
      <div className="container px-6 md:px-10">
        <div className="flex flex-col items-center text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            How Lakkam Works
          </h2>
          <p className="max-w-2xl text-lg md:text-xl text-emerald-100">
            Connecting travelers with authentic local experiences in just a few simple steps.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Step 1 - Search */}
          <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md transition-transform duration-300 ">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-inner">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-black">Search</h3>
            <p className="mt-3 text-gray-600 text-sm md:text-base">
              Find tourist attractions or enter your location to discover nearby local businesses.
            </p>
          </div>

          {/* Step 2 - Explore */}
          <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md transition-transform duration-300 ">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-inner">
              <MapPin className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-black">Explore</h3>
            <p className="mt-3 text-gray-600 text-sm md:text-base">
              Browse through a curated list of small businesses, read reviews, and view their offerings.
            </p>
          </div>

          {/* Step 3 - Connect */}
          <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md transition-transform duration-300 ">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-inner">
              <Star className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-black">Connect</h3>
            <p className="mt-3 text-gray-600 text-sm md:text-base">
              Visit the businesses, support local entrepreneurs, and share your authentic experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
