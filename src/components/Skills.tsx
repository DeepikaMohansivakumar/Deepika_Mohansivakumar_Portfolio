import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow mb-5">02 / Skills</p>
          <h2 className="section-title">Tools I work with.</h2>
        </motion.div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#20231f]/10 bg-[#20231f]/10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.article key={group.category} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: index * 0.06 }} className="min-h-52 bg-[#f5f3ed] p-7 sm:p-8">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#858a80]">0{index + 1}</p>
              <h3 className="text-lg font-semibold">{group.category}</h3>
              <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                {group.items.map((item) => (
                  <span key={item} className="text-sm leading-6 text-[#62675f]">{item}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
