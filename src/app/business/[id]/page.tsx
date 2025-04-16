"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import NavBar from "@/components/Nav";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import { MapPin, Phone } from "lucide-react";
import { Business } from "@/app/types/Business";
import Image from "next/image";

export default function BusinessPage() {
  const params = useParams();
  const id = params.id as string; // Get the ID from URL params

  const [business, setBusiness] = useState<Business | null>(null); // Initialize as null

  useEffect(() => {
    if (!id) return;

    // Fetch data from the API
    fetch(`/api/business/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch business");
        }
        return res.json();
      })
      .then((data) => {
        setBusiness(data); // Set the business data
      })
      .catch((err) => {
        console.error("Failed to fetch business", err);
      });
  }, [id]);

  if (!business) {
    return <p className="p-8 text-center text-gray-500">Loading...</p>;
  }

  // Dynamically import the Map component without SSR
  const MapComponent = dynamic(() => import("@/components/Map"), {
    ssr: false,
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <NavBar />

      {/* Back Link */}
      <div className="container mx-auto px-8 pt-18">
        <Link href="/explore" className="text-gray-500 text-sm hover:underline">
          ← Back to search results
        </Link>
      </div>

      {/* Business Header */}
      <div className="container mx-auto px-4 py-4 text-black">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{business.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-600 text-sm">
              <span>
                ⭐ {business.rating} ({business.reviewCount} reviews)
              </span>
              <span>•</span>
              <span>{business.category}</span>
              <span>•</span>
              <span>{business.priceRange}</span>
              <span>•</span>
              <span className="text-emerald-400">
                {business.distance}
              </span> from <span>{business.attraction}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {business.images.slice(0, 3).map((img: string, idx: number) => (
            <div key={idx} className="relative">
              <Image
                src={img || "/placeholder.svg"}
                alt={business.name}
                className="w-full h-100 object-cover rounded-lg"
                width={500} // specify the width for optimization
                height={500} // specify the height for optimization
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 text-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Column */}
          <div className="space-y-10">
            {/* About Section */}
            <section className="bg-white rounded-2xl shadow p-6 border">
              <h2 className="text-2xl font-semibold mb-4 text-emerald-600">
                About {business.name}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {business.description}
              </p>
            </section>

            {/* Meet the Owner */}
            <section className="bg-white rounded-2xl shadow p-6 border">
              <h2 className="text-2xl font-semibold mb-4 text-emerald-600">
                Meet the Owner
              </h2>
              <div className="flex items-start gap-5">
                <Image
                  src={business.owner.image || "/placeholder.svg"}
                  alt={business.name}
                  className="w-15 h-15 object-cover rounded-lg"
                  width={100}
                  height={100}
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {business.owner.name}
                  </h3>
                  <p className="text-gray-700 mt-1">{business.owner.story}</p>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="bg-white rounded-2xl shadow p-6 border">
              <h2 className="text-2xl font-semibold mb-4 text-emerald-600">
                Features
              </h2>
              <div className="flex flex-wrap gap-3">
                {business.features.map((feature: string, index: number) => (
                  <span
                    key={index}
                    className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-sm border border-emerald-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-10">
            {/* Contact Info */}
            <section className="bg-white rounded-2xl shadow p-6 border space-y-6">
              <h2 className="text-2xl font-semibold text-emerald-600">
                Contact Information
              </h2>

              <div className="flex items-start gap-4">
                <MapPin className="text-emerald-500 w-6 h-6 mt-1" />
                <div>
                  <p className="text-gray-800 font-medium">Address</p>
                  <p className="text-gray-600">{business.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-emerald-500 w-6 h-6 mt-1" />
                <div>
                  <p className="text-gray-800 font-medium">Phone</p>
                  <p className="text-gray-600">{business.phone}</p>
                </div>
              </div>
            </section>

            {/* Hours */}
            <section className="bg-white rounded-2xl shadow p-6 border">
              <h2 className="text-2xl font-semibold text-emerald-600 mb-4">
                Hours
              </h2>
              <ul className="space-y-2 text-sm text-gray-700">
                {business.hours.map((item, i) => (
                  <li key={i} className="flex justify-between border-b pb-1">
                    <span className="font-medium">{item.day}</span>
                    <span>{item.hours}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>

      {/* Map Location Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="border p-4 rounded">
          <h2 className="text-xl font-bold mb-2 text-gray-800">Map Location</h2>
          <div className="w-full h-[450px] rounded overflow-hidden border">
            <MapComponent businesses={[business]} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
