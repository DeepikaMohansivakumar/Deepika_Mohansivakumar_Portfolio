import { motion } from 'framer-motion'
import { GraduationCap, Users } from 'lucide-react'

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-[#f5f3ed] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-8 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
          <div>
            <p className="eyebrow mb-7">06 / Achievements</p>
            <h2 className="display-font text-[clamp(3.2rem,6.8vw,6.8rem)] leading-[0.86] tracking-[-0.05em]">Small steps.<br /><span className="italic text-[#75816c]">Meaningful milestones.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#74786f] sm:justify-self-end">Consistency, curiosity and milestones that shape my journey.</p>
        </motion.div>

        <div className="mt-14 border-y border-[#20231f]/15 sm:mt-20">
          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="achievement-feature relative grid gap-8 overflow-hidden py-8 sm:grid-cols-[0.65fr_1.35fr] sm:py-12 lg:py-14">
            <span className="achievement-watermark display-font pointer-events-none absolute -right-4 -top-20 select-none text-[18rem] leading-none text-[#75816c]/[0.06]" aria-hidden="true">01</span>
            <div className="relative z-10 flex items-start justify-between sm:block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858a80]">01 / Academic recognition</span>
              <GraduationCap size={24} strokeWidth={1.4} className="text-[#75816c] sm:mt-14" />
            </div>
            <div className="relative z-10">
              <p className="eyebrow">Academic Topper</p>
              <h3 className="display-font mt-3 text-4xl leading-[0.95] tracking-[-0.04em] sm:text-6xl">Paavai Engineering<br className="hidden sm:block" /> College</h3>
              <p className="mt-4 text-sm text-[#62675f]">B.E. Computer Science and Engineering (AI &amp; ML)</p>
              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#20231f]/10 pt-5 sm:grid-cols-3">
                <div><p className="eyebrow !text-[9px]">Academic batch</p><p className="mt-2 font-mono text-sm">2023–2027</p></div>
                <div><p className="eyebrow !text-[9px]">CGPA</p><p className="mt-2 font-mono text-sm">9.20</p></div>
                <div className="col-span-2 sm:col-span-1"><p className="eyebrow !text-[9px]">Recognition</p><p className="mt-2 text-sm font-semibold">Academic Topper</p></div>
              </div>
            </div>
          </motion.article>

          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}
            className="grid gap-8 border-t border-[#20231f]/15 py-8 sm:grid-cols-[0.65fr_1.35fr] sm:py-10">
            <div className="flex items-start justify-between sm:block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858a80]">02 / Participation</span>
              <Users size={22} strokeWidth={1.4} className="text-[#75816c] sm:mt-10" />
            </div>
            <div>
              <p className="eyebrow">36-Hour Hackathon</p>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="display-font text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">Hack with GDG – Season 3</h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#75816c]">Participant</span>
              </div>
              <p className="mt-4 text-sm text-[#62675f]">Google Developer Groups <span className="mx-2 text-[#a2a69d]">/</span> KSR College of Engineering</p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
