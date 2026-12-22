import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="bg-[#202823] py-24 text-[#f4f1e9] sm:py-32 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
          <div>
            <p className="eyebrow eyebrow-dark mb-7">04 / Experience</p>
            <h2 className="display-font text-[clamp(3.5rem,7vw,7rem)] leading-[0.86] tracking-[-0.05em]">Learning<br /><span className="italic text-[#aab69d]">in practice.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#b8beb3] sm:justify-self-end">
            Early professional experience building responsive interfaces and learning through hands-on collaboration.
          </p>
        </div>
        <div className="mt-14 border-t border-white/15 sm:mt-20">
          {experience.map((item) => (
            <motion.article key={item.org} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              className="grid gap-7 border-b border-white/15 py-8 sm:grid-cols-[0.38fr_0.62fr] sm:gap-10 sm:py-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#b3bea8]">{item.duration}</p>
                <span className="mt-4 hidden h-px w-12 bg-[#8d9b81] sm:block" />
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display-font text-3xl sm:text-4xl">{item.role}</h3>
                  <ArrowUpRight size={18} className="text-[#aab69d]" />
                </div>
                <p className="mt-2 text-sm text-[#b8beb3]">{item.org} <span className="px-1 text-[#72806e]">/</span> {item.location}</p>
                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {item.bullets.map((bullet) => <li key={bullet} className="text-xs leading-6 text-[#c5c9c0] sm:text-sm">— {bullet}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
