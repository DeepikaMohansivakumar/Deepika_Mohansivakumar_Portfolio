import { motion } from 'framer-motion'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="eyebrow mb-5">04 / Experience</p>
        <h2 className="section-title">Learning in practice.</h2>
        <div className="mt-12">
          {experience.map((item) => (
            <motion.article key={item.org} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="timeline-line relative grid gap-4 pb-12 pl-8 sm:grid-cols-[180px_1fr]">
              <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-[#f5f3ed] bg-[#717b69] ring-1 ring-[#717b69]" />
              <p className="font-mono text-xs leading-6 text-[#777f70]">{item.duration}</p>
              <div>
                <h3 className="text-xl font-semibold">{item.role}</h3>
                <p className="mt-1 text-sm text-[#777b73]">{item.org} · {item.location}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {item.bullets.map((bullet) => <li key={bullet} className="text-sm leading-6 text-[#62675f]">— {bullet}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
