'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-indigo-500 mb-4">Sohail Brohi</h3>
            <p className="text-slate-400">Full Stack Developer & Web Designer</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#about" className="hover:text-indigo-500 transition">About</a></li>
              <li><a href="#skills" className="hover:text-indigo-500 transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-indigo-500 transition">Projects</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-indigo-500 transition">GitHub</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition">LinkedIn</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; {currentYear} Sohail Brohi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
