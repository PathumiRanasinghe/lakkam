"use client";

import { useState, useEffect } from "react";
import { MapPin, Search, Star, Phone } from "lucide-react";
import MapComponent from "@/components/Map";
import NavBar from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { Business } from "@/app/types/Business";


export default function ExplorePage() {
  const [view, setView] = useState("list");
  const [searchQuery, setSearchQuery] = useState("")
  const [businesses, setBusinesses] = useState<Business[]>([]);


  useEffect(() => {
    fetch("/api/business")
      .then((res) => res.json())
      .then((data) => setBusinesses(data))
      .catch((err) => console.error("Error fetching businesses:", err));
  }, []);

  const filteredBusinesses = businesses.filter((b) =>
    `${b.name} ${b.location} ${b.category} ${b.attraction}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <div className="sticky top-16  w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
              <input
                type="search"
                placeholder="Search locations or attractions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView("list")}
                className={`px-4 py-2 text-sm font-medium rounded-md ${
                  view === "list"
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                List
              </button>
              <button
                onClick={() => setView("map")}
                className={`px-4 py-2 text-sm font-medium rounded-md ${
                  view === "map"
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                Map
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mt-1 mb-6">
            Explore Local Businesses
          </h1>

          {view === "list" ? (
            filteredBusinesses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBusinesses.map((business) => (
                  <Link
                    key={business._id}
                    href={`/business/${business._id}`}
                    className="group"
                  >
                    <div className="cursor-pointer overflow-hidden rounded-lg border hover:shadow-md transition-all bg-white">
                      <div className="aspect-video w-full overflow-hidden">
                        <Image
                          src={business.images?.[0] || "/placeholder.svg"}
                          alt={business.name}
                          className="object-cover w-full h-full transition-transform group-hover:scale-105"
                          width={500} 
                          height={500} 
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold">{business.name}</h3>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">
                              {business.rating}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">
                            {business.category}
                          </span>
                          <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">
                            {business.priceRange}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-2 text-sm text-gray-500">
                          <MapPin className="h-4 w-4" />
                          <span className="text-xs">{business.location}</span>
                        </div>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                          {business.description}
                        </p>
                        <div className="mt-2 text-xs text-gray-500">
                          {business.distance} from {business.attraction}
                        </div>

                        {/* Contact Info */}
                        <div className="mt-3 flex flex-col gap-1 text-xs text-gray-600">
                          {business.phone && (
                            <div className="flex items-center gap-1">
                              <Phone className="h-4 w-4 text-gray-400" />
                              <span>{business.phone}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No businesses match your search.</p>
            )
          ) : (
            <div
              className="w-full md:w-[600px] h-[600px] rounded-lg border overflow-hidden flex items-center justify-center text-gray-500 mx-auto"
              style={{ zIndex: 0 }}
            >
              <MapComponent businesses={filteredBusinesses} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
