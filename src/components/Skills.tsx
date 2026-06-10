'use client'

const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'] },
  { category: 'Tools', items: ['Git', 'Docker', 'GitHub', 'VS Code', 'Vercel'] },
  { category: 'Other', items: ['REST APIs', 'GraphQL', 'Web Design', 'Responsive Design', 'SEO'] },
]

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center py-20 px-4 bg-slate-800/50">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-white">
          My <span className="text-indigo-500">Skills</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div key={index} className="bg-slate-900 p-6 rounded-lg border border-slate-700 hover:border-indigo-600 transition">
              <h3 className="text-xl font-bold text-indigo-500 mb-4">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, idx) => (
                  <li key={idx} className="text-slate-400 hover:text-white transition flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
