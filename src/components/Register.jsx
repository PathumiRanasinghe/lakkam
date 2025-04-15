"use client";

import { useRouter } from "next/navigation";
import Button from "./ui/Button";

export default function Register() {
  const router = useRouter();

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 px-6 md:gap-16 lg:grid-cols-2">
          {/* First Card - Register Business */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100 transform transition-transform hover:scale-[1.01]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-700 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Join Today</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                Ready to showcase your local business?
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Register your business on Lakkam today, connect with travelers, and grow your local presence by being part of a global network.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row pt-2">
                <Button
                  size="lg"
                  className="btn-primary group"
                  onClick={() => router.push("/login")}
                >
                  Register Your Business
                </Button>
              </div>
            </div>
          </div>

          {/* Second Card - Explore Businesses */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-8 shadow-lg text-white transform transition-transform hover:scale-[1.01]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400 bg-emerald-500/50 px-3 py-1 text-sm text-white shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-white"></span>
                <span>Explore Now</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                Discover Local Businesses
              </h2>
              <p className="text-emerald-50 leading-relaxed">
                Find and explore the best local businesses around your favorite destinations. Whether you're traveling or staying local, Lakkam helps you discover what’s best nearby.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row pt-2">
                <Button
                  size="lg"
                  className="bg-white text-emerald-600 hover:bg-emerald-50 group"
                >
                  Start Exploring
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
