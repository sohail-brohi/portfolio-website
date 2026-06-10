'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-indigo-500">
              SB
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="#about" className="hover:text-indigo-500 transition">
              About
            </Link>
            <Link href="#skills" className="hover:text-indigo-500 transition">
              Skills
            </Link>
            <Link href="#projects" className="hover:text-indigo-500 transition">
              Projects
            </Link>
            <Link href="#contact" className="hover:text-indigo-500 transition">
              Contact
            </Link>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-slate-800"
          >
            <svg
              className="h-6 w-6"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden border-t border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="#about"
              className="block px-3 py-2 hover:bg-slate-800 rounded"
            >
              About
            </Link>
            <Link
              href="#skills"
              className="block px-3 py-2 hover:bg-slate-800 rounded"
            >
              Skills
            </Link>
            <Link
              href="#projects"
              className="block px-3 py-2 hover:bg-slate-800 rounded"
            >
              Projects
            </Link>
            <Link
              href="#contact"
              className="block px-3 py-2 hover:bg-slate-800 rounded"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
