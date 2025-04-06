"use client";

import { MapPin, Star } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Button from "./ui/Button";
import Image from "next/image";

const FeaturedDestinations = () => {
  interface Destination {
    _id: string;
    image?: string;
    name: string;
    location: string;
    description: string;
    businessCount: number;
    rating: number;
  }

  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch destinations from the API
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await fetch("/api/checkdb");
        const data = await response.json();
        // If data is empty or not in expected format, set an empty array
        if (Array.isArray(data)) {
          setDestinations(data);
        } else {
          console.error("Unexpected data format", data);
        }
      } catch (error) {
        console.error("Error fetching destinations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <section className="min-h-screen py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-emerald-500">
                Popular Destinations
              </h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl">
                Explore these trending locations and discover the local
                businesses that make them special.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-10 mt-8 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                key={destination._id}
                href={`/destination/${destination._id}`}
              >
                <div className="group relative overflow-hidden rounded-lg border cursor-pointer transition-all hover:shadow-lg">
                  <div className="aspect-video w-full overflow-hidden">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      width={500} // Provide a width (required by Next.js Image)
                      height={300} // Provide a height (required by Next.js Image)
                      className="object-cover w-full h-full transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold">{destination.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-500">
                        {destination.location}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {destination.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {destination.businessCount} local businesses
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">
                          {destination.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <Button>View All Destinations</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturedDestinations;
