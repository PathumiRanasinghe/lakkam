"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        router.push("/"); 
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError(err as string || "An error occurred. Please try again.");
    }
  };

  return (
    <div
      className="flex flex-col min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/login.jpg')" }}
    >
      <main className="flex-1 flex items-center justify-center py-12 px-4 bg-black/40">
        <div className="w-full max-w-md bg-white/30 backdrop-blur-md rounded-xl shadow-lg p-8 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back</h1>
            <p className="text-m text-gray-200 mt-2">Sign in to your Lakkam account</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-white">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    <span className="sr-only">
                      {showPassword ? "Hide password" : "Show password"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
            >
              Sign in
            </button>
          </form>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-gray-300" />
            <span className="px-2 text-xs text-black uppercase">Or continue with</span>
            <div className="flex-grow border-t border-gray-300" />
          </div>

          <div className="grid grid-cols-1">
            <button
              type="button"
              className="w-full border border-gray-300 rounded-md px-4 py-2 flex items-center justify-center bg-white/80 hover:bg-white transition"
            >
              {/* Google icon */}
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="none">
                {/* Google paths */}
              </svg>
              <span className="text-sm font-medium text-gray-700">Google</span>
            </button>
          </div>

          <div className="text-center text-sm text-white">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium text-emerald-700 hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
