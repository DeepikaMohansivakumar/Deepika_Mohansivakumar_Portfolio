import { motion } from 'framer-motion'
import { ArrowUpRight, CloudSun, Fingerprint, Github, Sprout } from 'lucide-react'
import { projects } from '../data/projects'

function ProjectArtwork({ id }: { id: string }) {
  if (id === 'virtual-mandi') {
    return (
      <div className="project-art mandi-art relative flex h-full min-h-[330px] flex-col justify-between overflow-hidden p-7 sm:p-10">
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#d9e1d0]/75">A marketplace with purpose</span>
          <Sprout size={19} strokeWidth={1.4} className="text-[#dce7d2]" />
        </div>
        <div className="relative z-10">
          <p className="display-font text-[clamp(3.5rem,7vw,6.6rem)] leading-[0.8] tracking-[-0.05em] text-[#f4f1e9]">Virtual<br /><span className="italic text-[#b8c5a9]">Mandi</span></p>
          <div className="mt-10 grid grid-cols-3 border-t border-white/20 pt-4">
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/65">Listings</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/65">Price info</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/65">Weather</span>
          </div>
        </div>
        <div className="mandi-sun absolute -right-10 top-1/4 h-64 w-64 rounded-full border border-white/10" aria-hidden="true" />
        <div className="mandi-sun absolute -right-1 top-[34%] h-44 w-44 rounded-full border border-white/10" aria-hidden="true" />
        <CloudSun className="absolute bottom-8 right-8 text-white/[0.12]" size={72} strokeWidth={0.8} aria-hidden="true" />
      </div>
    )
  }

  if (id === 'credverify') {
    return (
      <div className="cred-art relative flex min-h-[330px] flex-col justify-between overflow-hidden p-7 sm:p-10">
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#e2dce9]/70">Trust, made verifiable</span>
          <Fingerprint size={19} strokeWidth={1.4} className="text-[#d8c8ed]" />
        </div>
        <div className="relative z-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c8b7dd]">Credential integrity</p>
          <p className="display-font mt-3 text-[clamp(3.2rem,6.5vw,6rem)] leading-[0.9] tracking-[-0.05em] text-[#f4f1e9]">Cred<span className="italic text-[#c8b7dd]">Verify</span></p>
          <div className="mt-8 flex items-center gap-3">
            <div className="hash-mark flex h-10 w-10 items-center justify-center border border-[#c8b7dd]/35 font-mono text-lg text-[#e1d7ec]">#</div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#e2dce9]/75">SHA-256</p>
              <p className="mt-1 text-[10px] text-[#e2dce9]/50">Certificate verification</p>
            </div>
          </div>
        </div>
        <div className="cred-lines absolute -right-12 top-1/4 h-60 w-60 rotate-45 border border-[#c8b7dd]/15" aria-hidden="true" />
        <div className="cred-lines absolute -right-4 top-[30%] h-44 w-44 rotate-45 border border-[#c8b7dd]/15" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="sign-art relative flex min-h-[330px] flex-col justify-between overflow-hidden p-7 sm:p-10">
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#e3e1d7]/70">Language beyond words</span>
        <span className="font-mono text-xs text-[#e3e1d7]/70">AI / ML</span>
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4">
        <p className="display-font max-w-sm text-[clamp(2.7rem,5.5vw,5.3rem)] leading-[0.88] tracking-[-0.04em] text-[#f4f1e9]">Tamil<br /><span className="italic text-[#d6c6a6]">Sign Language</span></p>
        <div className="gesture-rings relative mb-1 h-20 w-20 shrink-0 rounded-full border border-[#d6c6a6]/40 sm:h-28 sm:w-28">
          <span className="absolute inset-3 rounded-full border border-[#d6c6a6]/35" />
          <span className="absolute inset-6 rounded-full border border-[#d6c6a6]/30" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6c6a6]" />
        </div>
      </div>
      <span className="relative z-10 border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">Accessibility · Recognition</span>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#f5f3ed] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-7">03 / Selected work</p>
            <h2 className="display-font text-[clamp(3.5rem,7.5vw,7.5rem)] leading-[0.85] tracking-[-0.055em]">Ideas made<br /><span className="italic text-[#75816c]">tangible.</span></h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#74786f] sm:pb-2">
            Projects exploring software, emerging technologies and human-centred problem solving.
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {projects.map((project, index) => (
            <motion.article key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55 }} className={`project-row grid items-stretch gap-7 lg:grid-cols-2 lg:gap-12 ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="project-visual group relative block overflow-hidden">
                <ProjectArtwork id={project.id} />
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} project on GitHub`}
                  className="project-visit absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f3ed] text-[#20231f] opacity-0 shadow-lg transition duration-300 group-hover:opacity-100 focus-visible:opacity-100">
                  <ArrowUpRight size={19} />
                </a>}
              </div>
              <div className="flex flex-col justify-center py-2 lg:py-8">
                <div className="flex items-center justify-between border-b border-[#20231f]/15 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858a80]">Project / 0{index + 1}</span>
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`} className="inline-flex items-center gap-2 text-xs font-semibold text-[#4c5546] transition hover:text-[#75816c]">
                      <Github size={15} /> Repository <ArrowUpRight size={14} />
                    </a>
                  ) : <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#999d94]">Academic project</span>}
                </div>
                <p className="eyebrow mt-6">{project.categories.join(' / ')}</p>
                <h3 className="display-font mt-3 text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl">{project.title}</h3>
                <p className="mt-4 text-sm font-semibold text-[#555b51]">{project.tagline}</p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#74786f]">{project.description}</p>

                {project.details && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.details.map((detail) => (
                      <div key={detail.label} className="border-l border-[#a5ad9b] pl-3">
                        <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#7b8373]">{detail.label}</p>
                        <p className="mt-1 text-xs leading-5 text-[#6b7067]">{detail.items.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                )}
                {project.features && <p className="mt-5 text-xs leading-6 text-[#6b7067]">{project.features.join(' · ')}</p>}

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 border-t border-[#20231f]/10 pt-4">
                  {project.tech.map((item) => <span key={item} className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#777d72]">{item}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
