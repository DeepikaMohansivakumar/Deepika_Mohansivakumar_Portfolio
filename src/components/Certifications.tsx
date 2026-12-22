import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'

const certifications = [
  { title: 'AI Fundamentals: Foundation for Understanding AI', issuer: 'IBM', date: 'February 2026' },
  { title: 'Git and GitHub IBM Developer', issuer: 'IBM SkillsBuild Student Ambassador Program', date: 'February 2026' },
  { title: 'Connecting to MongoDB in C#', issuer: 'MongoDB', date: 'June 2025' },
  { title: 'Java Full Stack Development', issuer: 'REVAMP' },
]

export default function Certifications() {
  return (
    <section id="certifications" className="bg-[#e7e9e1] py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-[0.7fr_1.3fr] sm:items-end">
          <div>
            <p className="eyebrow mb-7">07 / Certifications</p>
            <h2 className="display-font text-[clamp(3.3rem,6.8vw,6.8rem)] leading-[0.86] tracking-[-0.05em]">Focused<br /><span className="italic text-[#75816c]">learning.</span></h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#74786f] sm:justify-self-end">Focused learning. Continuous growth.</p>
        </div>
        <div className="mt-12 grid gap-x-10 sm:mt-16 sm:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.article key={certification.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="credential-row group relative border-t border-[#20231f]/20 py-6 sm:py-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858a80]">Credential / 0{index + 1}</span>
                <BadgeCheck size={17} strokeWidth={1.4} className="text-[#75816c] transition-transform group-hover:rotate-12" />
              </div>
              <h3 className="mt-7 max-w-md text-lg font-semibold leading-7 text-[#2e332d] sm:text-xl">{certification.title}</h3>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm text-[#596054]">{certification.issuer}</p>
                  {certification.date && <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#858a80]">Issued {certification.date}</p>}
                </div>
                <ArrowUpRight size={16} className="text-[#9ca296] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </motion.article>
          ))}
          <div className="border-t border-[#20231f]/20 sm:col-span-2" />
        </div>
      </div>
    </section>
  )
}
