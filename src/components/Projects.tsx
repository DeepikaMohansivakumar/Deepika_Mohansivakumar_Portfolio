import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="border-t border-[#20231f]/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow mb-5">03 / Selected work</p>
          <h2 className="section-title">Projects with purpose.</h2>
        </motion.div>

        <div className="mt-12 space-y-5">
          {projects.map((project, index) => (
            <motion.article key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="card card-hover grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[0.72fr_1.28fr]">
              <div className="flex min-h-72 flex-col justify-between bg-[#dde1d5] p-7 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-[#777f70]">0{index + 1}</span>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#20231f]/15 transition hover:bg-[#20231f] hover:text-white">
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
                <div>
                  <p className="eyebrow">{project.categories.join(' / ')}</p>
                  <h3 className="display-font mt-4 text-4xl leading-[0.95] sm:text-5xl">{project.title}</h3>
                </div>
              </div>
              <div className="p-7 sm:p-9 lg:p-10">
                <p className="text-lg font-semibold">{project.tagline}</p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#74786f] sm:text-base">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full border border-[#20231f]/12 px-3 py-1.5 text-xs text-[#62675f]">{item}</span>
                  ))}
                </div>
                {project.features && (
                  <ul className="mt-6 grid gap-2 sm:grid-cols-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="text-sm leading-6 text-[#62675f]">— {feature}</li>
                    ))}
                  </ul>
                )}
                {project.details && (
                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    {project.details.map((detail) => (
                      <div key={detail.label}>
                        <p className="eyebrow mb-2">{detail.label}</p>
                        <p className="text-sm leading-7 text-[#62675f]">{detail.items.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
