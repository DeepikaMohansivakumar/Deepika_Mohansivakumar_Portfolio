import { motion } from 'framer-motion'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="bg-[#202823] pb-24 pt-16 text-[#f4f1e9] sm:pb-32 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-5 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow eyebrow-dark mb-6">05 / Education</p>
            <h2 className="display-font text-[clamp(3rem,6vw,6rem)] leading-[0.86] tracking-[-0.05em]">Academic<br /><span className="italic text-[#aab69d]">foundation.</span></h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#b8beb3]">A foundation in computer science, with a focus on AI and machine learning.</p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <motion.article key={item.program} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={`education-entry relative grid gap-3 border-t border-white/15 py-7 sm:grid-cols-[150px_1fr_0.55fr] sm:gap-8 sm:py-9 ${index === 0 ? 'education-entry-featured' : ''}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#aab69d]">{item.duration}</p>
              <div>
                <h3 className="display-font text-2xl leading-tight sm:text-3xl">{item.program}</h3>
                <p className="mt-2 text-sm text-[#b8beb3]">{item.school}</p>
              </div>
              <div className="flex flex-col justify-between gap-4 sm:items-end sm:text-right">
                <p className="max-w-sm text-xs leading-6 text-[#b8beb3]">{item.detail}</p>
                {index === 0 && <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#d5ddcc]">CGPA <span className="ml-2 text-lg font-medium">9.20</span></p>}
              </div>
            </motion.article>
          ))}
          <div className="border-t border-white/15" />
        </div>
      </div>
    </section>
  )
}
