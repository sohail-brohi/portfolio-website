'use client'

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-white">
          About <span className="text-indigo-500">Me</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-slate-400 mb-6">
              I'm a passionate full-stack developer with a love for creating beautiful and functional web applications.
              With expertise in modern web technologies, I bring ideas to life through code.
            </p>
            <p className="text-lg text-slate-400 mb-6">
              My journey in web development started with a curiosity about how websites work, and it has evolved into a 
              professional career building scalable applications for businesses and startups.
            </p>
            <p className="text-lg text-slate-400">
              When I'm not coding, you can find me learning new technologies, contributing to open-source projects, or 
              sharing knowledge with the developer community.
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-pink-600 rounded-lg h-96 flex items-center justify-center">
            <span className="text-4xl">👨‍💻</span>
          </div>
        </div>
      </div>
    </section>
  )
}
