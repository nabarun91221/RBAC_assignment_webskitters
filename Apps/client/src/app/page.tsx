"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-6xl md:text-7xl font-serif font-semibold tracking-tight mb-6">
          N.M Carolina
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed mb-10">
          A modern editorial space for thoughtful writing,
          deep ideas, and refined storytelling.
        </p>

        <div className="flex gap-4">
          <Link
            href="/blogs"
            className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
          >
            Explore Articles
          </Link>

          <Link
            href="/about"
            className="px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-100 transition"
          >
            About
          </Link>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12 text-center">

          <div>
            <h3 className="text-2xl font-serif mb-4">Editorial Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              Thoughtfully crafted articles designed with clarity,
              depth and elegance.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-4">Modern Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Clean typography and spacious layouts inspired by
              contemporary editorial platforms.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-4">Meaningful Ideas</h3>
            <p className="text-gray-600 leading-relaxed">
              Writing that explores technology, culture, and
              thoughtful perspectives.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-gray-50 py-24 text-center px-6">
        <h2 className="text-4xl font-serif mb-6">
          Start Reading Today
        </h2>
        <p className="text-gray-600 mb-8">
          Discover insights crafted for curious minds.
        </p>

        <Link
          href="/blogs"
          className="px-10 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
        >
          View All Articles
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} N.M Carolina — All rights reserved.
      </footer>
    </main>
  );
}