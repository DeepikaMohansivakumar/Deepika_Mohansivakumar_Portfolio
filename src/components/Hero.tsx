import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="hero-section relative min-h-[min(900px,100svh)] overflow-hidden px-5 pb-16 pt-28 text-[#f4f1e9] sm:px-8 sm:pt-36 lg:flex lg:min-h-[850px] lg:items-center lg:px-12 lg:py-28">
      <div className="hero-orbit pointer-events-none absolute -right-36 top-8 h-[650px] w-[650px] rounded-full border border-white/[0.07]" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-inner pointer-events-none absolute -right-12 top-32 h-[440px] w-[440px] rounded-full border border-white/[0.06]" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: 'easeOut' }} className="relative z-10">
          <div className="mb-9 flex items-center gap-3">
            <span className="h-px w-9 bg-[#aab69d]" />
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c2cabb]">Software · Intelligence · Craft</p>
          </div>
          <h1 className="display-font max-w-4xl text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.06em] lg:text-[clamp(4.5rem,6.6vw,6.2rem)]">
            Deepika
            <span className="hero-name-last block pt-3 italic text-[#aab69d]">Mohansivakumar<span className="hero-period">.</span></span>
          </h1>
          <div className="mt-9 flex max-w-xl gap-4">
            <span className="mt-1 h-11 w-px shrink-0 bg-[#aab69d]/60" />
            <div>
              <p className="text-sm font-semibold leading-6 text-[#f4f1e9] sm:text-base">
                Aspiring Software Developer <span className="text-[#93a08a]">/</span> AI &amp; ML <span className="text-[#93a08a]">/</span> Full Stack Development
              </p>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#b8beb3]">
                Building thoughtful software and exploring how intelligent systems can meet real-world needs.
              </p>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#projects" className="group inline-flex items-center gap-3 border-b border-[#aab69d] pb-2 text-sm font-semibold text-[#f4f1e9] transition hover:text-[#c7d0bc]">
              Explore selected work <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm text-[#b8beb3] transition hover:text-white">
              <Mail size={15} /> Get in touch
            </a>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <a href="https://www.linkedin.com/in/deepika-mohansivakumar" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="social-link flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#e2e4dc] transition hover:border-[#aab69d] hover:bg-white/[0.06]">
              <Linkedin size={16} />
            </a>
            <a href="https://github.com/DeepikaMohansivakumar" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="social-link flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#e2e4dc] transition hover:border-[#aab69d] hover:bg-white/[0.06]">
              <Github size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[500px] lg:justify-self-end">
          <span className="absolute -left-4 top-12 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c2cabb] [writing-mode:vertical-rl]">01 — Profile</span>
          <div className="hero-photo-frame relative aspect-[4/5] overflow-hidden bg-[#ddd9cc] p-2 sm:p-3">
            <img src="/profile.jpg" alt="Deepika Mohansivakumar" className="h-full w-full object-cover object-top" loading="eager" decoding="async" />
            <div className="absolute inset-x-2 bottom-2 flex items-end justify-between bg-gradient-to-t from-[#101713]/75 to-transparent px-5 pb-5 pt-16 sm:inset-x-3 sm:bottom-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">Deepika Mohansivakumar</span>
              <ArrowUpRight size={17} className="text-white/85" />
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#aeb6a9] lg:flex">
        Scroll to explore <span className="h-8 w-px bg-[#aab69d]/60" />
      </a>
    </section>
  )
}
