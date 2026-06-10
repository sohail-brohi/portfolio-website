'use client'

const projects = [
  {
    title: 'Project One',
    description: 'A modern web application built with Next.js and TypeScript',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'Project Two',
    description: 'Full-stack application with real-time features',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
  },
  {
    title: 'Project Three',
    description: 'E-commerce platform with payment integration',
    tech: ['Next.js', 'PostgreSQL', 'Stripe'],
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-white">
          Featured <span className="text-indigo-500">Projects</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-indigo-600 transition transform hover:scale-105">
              <div className="bg-gradient-to-br from-indigo-600 to-pink-600 h-48 flex items-center justify-center">
                <span className="text-5xl">💻</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="text-indigo-500 hover:text-indigo-400 font-semibold transition"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
