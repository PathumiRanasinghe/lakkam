"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import useUser from "@/hooks/useUser";
import {
  Building2,
  ChevronDown,
  LogOut,
  Menu,
  PlusCircle,
  Settings,
  Store,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const routes = [
    {
      icon: Building2,
      label: "Dashboard",
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      icon: Store,
      label: "My Businesses",
      href: "/dashboard/businesses",
      active: pathname === "/dashboard/businesses",
    },
    {
      icon: PlusCircle,
      label: "Add Business",
      href: "/dashboard/add-business",
      active: pathname === "/dashboard/add-business",
    },
    {
      icon: User,
      label: "Profile",
      href: "/dashboard/profile",
      active: pathname === "/dashboard/profile",
    },
    {
      icon: Settings,
      label: "Settings",
      href: "/dashboard/settings",
      active: pathname === "/dashboard/settings",
    },
  ];
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/login");
  };

  const user = useUser();
  const userName = user ? user.firstName : "Guest";

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container mx-auto flex h-16 items-center px-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mr-4 lg:hidden border p-2 rounded"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <Image
              src="/favicon.svg"
              alt="Lakkam Logo"
              width={30}
              height={30}
            />
            Lakkam
          </Link>

          {/* Avatar Dropdown */}
          <div className="ml-auto relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100"
            >
              <Image
                src="/avatar.jpg"
                alt="Marie Dupont"
                width={40}
                height={40}
              />
              <span className="hidden md:inline">
              {userName}
              </span>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow border rounded z-50">
                <Link
                  href="/dashboard/profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  <User className="inline-block mr-2 h-4 w-4" />
                  Profile
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  <Settings className="inline-block mr-2 h-4 w-4" />
                  Settings
                </Link>
                <div className="border-t my-1" />
                <Link
                  href="/login"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  <LogOut className="inline-block mr-2 h-4 w-4" />
                  <button
                    onClick={handleLogout}
                    className="bg-white text-gray-400 px-6 py-2 hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <nav className="flex flex-col p-4 gap-2">
              {routes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded px-3 py-2 text-sm ${
                    route.active
                      ? "bg-teal-100 text-teal-900"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black"
                  }`}
                >
                  <route.icon className="h-4 w-4" />
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Body Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col border-r bg-white shadow-md ">
          <nav className="flex-1 p-6 space-y-2">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={`flex items-center gap-4 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  route.active
                    ? "bg-emerald-100 text-emerald-600"
                    : "text-gray-700 hover:bg-gray-100 hover:text-black"
                }`}
              >
                <route.icon className="h-5 w-5" />
                {route.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
