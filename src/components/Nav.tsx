"use client";

import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Button from "./ui/Button";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
      <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#ffffff]/90 backdrop-blur-md" : "bg-transparent"}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
            <Image src="/favicon.svg" alt="Lakkam Logo" width={24} height={24} />
              <p className="text-2xl font-bold text-emerald-500 ml-5">Lakkam</p>
            </div>

            <div className="hidden md:flex items-center space-x-8 text-emerald-500">
              <a href="#explore" className=" hover:text-emerald-700 transition-colors">Explore</a>
              <a href="#pricing" className=" hover:text-emerald-700  transition-colors">Pricing</a>
              <a href="#about" className=" hover:text-emerald-700  transition-colors">About</a>
              <a href="#contact" className=" hover:text-emerald-700  transition-colors">Contact</a>
              <a href="#login" className=" hover:text-emerald-700  transition-colors">Login</a>
              <Button className="bg-emerald-700 text-black px-6 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                Sign Up
              </Button>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars className=" text-emerald-600" size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-4">
              <a href="#explore" className=" hover:text-emerald-700 transition-colors">Explore</a>
              <a href="#pricing" className=" hover:text-emerald-700  transition-colors">Pricing</a>
              <a href="#about" className=" hover:text-emerald-700  transition-colors">About</a>
              <a href="#contact" className=" hover:text-emerald-700  transition-colors">Contact</a>
              <Button className="bg-emerald-700 text-white px-6 py-2 rounded-full hover:bg-emerald-600 transition-colors">
                LogIn/SignUp
              </Button>
              </div>
            </div>
          )}
        </nav>
      </header>
  );
}
