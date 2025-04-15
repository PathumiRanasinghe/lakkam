"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password }),
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      alert(data.error || "Registration failed")
    } else {
      alert("Registration successful!")
      router.push("/login") // redirect to login
    }
  }

  return (
    <div
      className="flex flex-col min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/login.jpg')" }}
    >
      <main className="flex-1 flex items-center justify-center py-12 px-4 bg-black/30">
        <div className="w-full max-w-md bg-white/30 backdrop-blur-md rounded-xl shadow-lg p-8 space-y-3">
          <div className="text-center">
            <h1 className="text-3xl text-white font-bold tracking-tight">Create an account</h1>
            <p className="text-sm text-gray-100 mt-2">
              Join Lakkam to discover local businesses around the world
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="first-name" className="text-sm text-white font-medium">First name</label>
                <input
                  id="first-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  required
                  className="w-full px-3 py-2 text-black border border-gray-100 rounded-md text-sm"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="last-name" className="text-sm text-white font-medium">Last name</label>
                <input
                  id="last-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  required
                  className="w-full px-3 py-2 text-black border border-gray-100 rounded-md text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-white font-medium">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full px-3 py-2 border text-black border-gray-300 rounded-md text-sm"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm text-white font-medium">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded-md text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-2 text-gray-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4 text-gray-300" /> : <Eye className="w-4 h-4 text-gray-300" />}
                </button>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <input type="checkbox" id="terms" className="mt-1" required />
              <label htmlFor="terms" className="text-sm text-black">
                I agree to the{" "}
                <Link href="/terms" className="text-emerald-700 hover:underline">Terms of Service</Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-emerald-700 hover:underline">Privacy Policy</Link>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 text-white py-2 px-4 rounded-md hover:bg-emerald-700 text-sm font-medium"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-gray-300" />
            <span className="px-2 text-xs text-black uppercase">Or continue with</span>
            <div className="flex-grow border-t border-gray-300" />
          </div>

          <div>
            <button
              type="button"
              className="w-full text-gray-700 border border-gray-300 rounded-md py-2 px-4 flex items-center justify-center text-sm hover:bg-gray-100"
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
          </div>

          <div className="text-center text-sm text-black">
            Already have an account?{" "}
            <Link href="/login" className="text-emerald-700 font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
