"use client";
import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 Not Found</title>
        <link
          href="https://fonts.googleapis.com/css?family=Raleway:300,700"
          rel="stylesheet"
        />
      </Head>

      <div className="w-full h-screen bg-teal-100 font-raleway relative overflow-hidden">
        <h1 className="text-white text-center text-4xl font-light mt-10 mb-[-40px] z-10 relative">
          Simple Pure CSS3 • 404 Error Page
        </h1>

        <div className="bg-white text-center relative mt-[-60px] shadow-inner z-10 pb-16">
          {/* Skewed white bar */}
          <div className="absolute top-[-50px] left-0 w-full h-[100px] bg-white origin-top-left -skew-y-[4deg]"></div>

          {/* 404 Text */}
          <p className="text-[240px] text-white pt-16 relative z-20 leading-none">
            404
            <br />
            <small className="text-[40px] align-top leading-none">PAGE NOT FOUND</small>
          </p>

          {/* Back to Home Button */}
          <div className="relative z-20">
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-teal-400 text-white font-semibold rounded-xl hover:bg-teal-600 transition"
            >
              ⬅ Back to Home
            </Link>
          </div>

          {/* Animated Circles */}
          <span className="circle small w-[140px] h-[140px] bg-teal-300 rounded-full absolute z-0 animate-smallmove top-[80px] left-1/2"></span>
          <span className="circle med w-[200px] h-[200px] bg-teal-400 rounded-full absolute z-0 animate-medmove top-0 left-[10%]"></span>
          <span className="circle big w-[400px] h-[400px] bg-teal-200 rounded-full absolute z-0 animate-bigmove top-[200px] right-0"></span>
        </div>
      </div>
    </>
  );
}
