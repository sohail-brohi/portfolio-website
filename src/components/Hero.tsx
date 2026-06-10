'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="text-center max-w-4xl">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white">
          Hi, I'm <span className="text-indigo-500">Sohail Brohi</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 mb-8">
          Full Stack Developer | Web Designer | Tech Enthusiast
        </p>
        <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
          I create modern, responsive web applications with cutting-edge technologies.
          Let's build something amazing together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#projects"
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition"
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 border-2 border-indigo-600 text-indigo-400 hover:bg-indigo-600/10 rounded-lg font-semibold transition"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
