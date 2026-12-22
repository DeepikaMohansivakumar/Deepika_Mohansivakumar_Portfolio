import { motion } from 'framer-motion'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="pb-24 pt-14 sm:pb-32 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="eyebrow mb-5">05 / Education</p>
        <h2 className="section-title">Academic foundation.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#20231f]/10 bg-[#20231f]/10 lg:grid-cols-3">
          {education.map((item, index) => (
            <motion.article key={item.program} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="min-h-72 bg-[#ebece6] p-7 sm:p-8">
              <p className="font-mono text-xs text-[#777f70]">{item.duration}</p>
              <h3 className="mt-6 text-lg font-semibold leading-7">{item.program}</h3>
              <p className="mt-2 text-sm text-[#777b73]">{item.school}</p>
              <p className="mt-5 text-sm leading-7 text-[#62675f]">{item.detail}</p>
              {index === 0 && <p className="mt-5 text-sm font-semibold text-[#717b69]">CGPA: 9.20</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
