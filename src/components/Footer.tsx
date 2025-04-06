import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full border-t py-6 md:py-8">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-8">
        {/* Left-aligned logo and name */}
        <div className="flex items-center gap-2">
          <Link href="#" className="flex items-center gap-2 font-semibold">
            <Image
              src="/favicon.svg"
              alt="Lakkam Logo"
              width={24}
              height={24}
            />
            <span className="text-xl text-emerald-500">Lakkam</span>
          </Link>
        </div>

        {/* Centered copyright text */}
        <div className="flex-grow text-center">
          <p className="text-sm text-gray-500">© 2025 Lakkam. All rights reserved.</p>
        </div>

        {/* Right-aligned links */}
        <div className="flex gap-4">
          <Link href="/terms" className="text-sm text-gray-500 hover:underline underline-offset-4">
            Terms
          </Link>
          <Link href="/privacy" className="text-sm text-gray-500 hover:underline underline-offset-4">
            Privacy
          </Link>
          <Link href="/contact" className="text-sm text-gray-500 hover:underline underline-offset-4">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
