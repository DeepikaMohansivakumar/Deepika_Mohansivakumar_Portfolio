import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#e7e9e1] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="eyebrow mb-7">02 / Skills</p>
            <h2 className="display-font text-[clamp(3.5rem,7vw,7rem)] leading-[0.85] tracking-[-0.05em]">
              A growing<br /><span className="italic text-[#75816c]">toolkit.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm leading-7 text-[#6d7268]">
              Technologies and concepts I’ve worked with through coursework, self-directed learning and projects.
            </p>
            <div className="mt-12 hidden h-40 w-40 items-center justify-center rounded-full border border-[#87917d]/35 lg:flex">
              <span className="skill-orbit h-28 w-28 rounded-full border border-[#87917d]/45" />
              <span className="absolute h-2 w-2 translate-x-12 -translate-y-12 rounded-full bg-[#75816c]" />
            </div>
          </motion.div>

          <div className="border-t border-[#20231f]/20">
            {skillGroups.map((group, index) => (
              <motion.div key={group.category} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="skill-list-row grid gap-3 border-b border-[#20231f]/15 py-5 sm:grid-cols-[150px_1fr] sm:items-baseline sm:py-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[#94988f]">0{index + 1}</span>
                  <h3 className="text-sm font-semibold text-[#343a32]">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {group.items.map((item, itemIndex) => (
                    <span key={item} className={`skill-name text-sm sm:text-base ${itemIndex === 0 ? 'text-[#20251f]' : 'text-[#686e64]'}`}>
                      {item}{itemIndex < group.items.length - 1 && <span className="ml-4 text-[#a2a69d]">/</span>}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
