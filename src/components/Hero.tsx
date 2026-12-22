import { motion } from 'framer-motion'
import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[760px] px-5 pt-28 sm:px-8 lg:flex lg:items-center lg:px-12 lg:pt-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.18fr_0.82fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
          <p className="eyebrow mb-7">Portfolio / 2026</p>
          <h1 className="display-font max-w-4xl text-[clamp(3.7rem,8vw,7.8rem)] leading-[0.86] tracking-[-0.055em] text-[#20231f]">
            Deepika
            <span className="block italic text-[#717b69]">Mohansivakumar.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base font-medium leading-7 text-[#596054] sm:text-lg">
            Aspiring Software Developer | AI &amp; ML | Full Stack Development
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#777b73] sm:text-base">
            I build practical, human-centred applications by combining software engineering, machine learning and thoughtful user experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#20231f] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#6f7968]">
              View projects <ArrowDownRight size={17} />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold text-[#596054] transition hover:text-[#20231f]">
              <Mail size={16} /> Contact me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a href="https://www.linkedin.com/in/deepika-mohansivakumar" target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#20231f]/15 transition hover:border-[#6f7968] hover:bg-white/70">
              <Linkedin size={17} />
            </a>
            <a href="https://github.com/DeepikaMohansivakumar" target="_blank" rel="noopener noreferrer"
              aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#20231f]/15 transition hover:border-[#6f7968] hover:bg-white/70">
              <Github size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.85, delay: 0.12 }}
          className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -left-5 top-8 h-28 w-28 rounded-full border border-[#6f7968]/25" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#20231f]/10 bg-[#e2e4da] p-3">
            <img src="/profile.jpg" alt="Deepika Mohansivakumar" className="h-full w-full rounded-[1.5rem] object-cover object-top" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
