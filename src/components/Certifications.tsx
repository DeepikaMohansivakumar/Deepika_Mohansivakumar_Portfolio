import { motion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'

const certifications = [
  {
    title: 'AI Fundamentals: Foundation for Understanding AI',
    issuer: 'IBM',
    date: 'February 2026',
  },
  {
    title: 'Git and GitHub IBM Developer',
    issuer: 'IBM SkillsBuild Student Ambassador Program',
    date: 'February 2026',
  },
  {
    title: 'Connecting to MongoDB in C#',
    issuer: 'MongoDB',
    date: 'June 2025',
  },
  {
    title: 'Java Full Stack Development',
    issuer: 'REVAMP',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="border-y border-[#20231f]/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="eyebrow mb-5">07 / Certifications</p>
        <h2 className="section-title">Focused learning. Continuous growth.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="card card-hover min-h-52 rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#777f70]">0{index + 1}</span>
                <BadgeCheck size={20} className="shrink-0 text-[#717b69]" />
              </div>
              <h3 className="mt-10 text-lg font-semibold leading-7">{certification.title}</h3>
              <p className="mt-3 text-sm text-[#62675f]">{certification.issuer}</p>
              {certification.date && (
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-[#777f70]">
                  Issued {certification.date}
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
