import { motion } from 'framer-motion'
import { GraduationCap, Users } from 'lucide-react'

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="eyebrow mb-5">06 / Achievements</p>
        <h2 className="section-title">Consistency, curiosity and milestones that shape my journey.</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card card-hover min-h-72 rounded-2xl p-7 sm:p-9"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-mono text-xs text-[#777f70]">01</span>
              <GraduationCap size={24} strokeWidth={1.5} className="shrink-0 text-[#717b69]" />
            </div>
            <div className="mt-12 sm:mt-16">
              <p className="eyebrow">Academic Topper</p>
              <h3 className="mt-4 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">Paavai Engineering College</h3>
              <p className="mt-4 text-sm leading-7 text-[#62675f]">
                B.E. Computer Science and Engineering (AI &amp; ML)
              </p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#20231f]/10 pt-5">
                <div>
                  <p className="text-xs text-[#777b73]">Academic Batch</p>
                  <p className="mt-1 font-mono text-sm text-[#20231f]">2023–2027</p>
                </div>
                <div>
                  <p className="text-xs text-[#777b73]">CGPA</p>
                  <p className="mt-1 font-mono text-sm text-[#20231f]">9.20</p>
                </div>
                <div>
                  <p className="text-xs text-[#777b73]">Recognition</p>
                  <p className="mt-1 text-sm font-semibold text-[#20231f]">Academic Topper</p>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="card card-hover min-h-72 rounded-2xl p-7 sm:p-9"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-mono text-xs text-[#777f70]">02</span>
              <Users size={24} strokeWidth={1.5} className="shrink-0 text-[#717b69]" />
            </div>
            <div className="mt-12 sm:mt-16">
              <p className="eyebrow">36-Hour Hackathon</p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">Hack with GDG – Season 3</h3>
              <p className="mt-5 text-sm leading-7 text-[#62675f]">
                Organized by Google Developer Groups
              </p>
              <p className="mt-1 text-sm leading-7 text-[#62675f]">
                KSR College of Engineering
              </p>
              <p className="mt-6 border-t border-[#20231f]/10 pt-5 text-sm font-semibold text-[#20231f]">
                Hackathon Participant
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
