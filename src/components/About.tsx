import { motion } from 'framer-motion'
import { BrainCircuit, Code2, RefreshCcw, Users } from 'lucide-react'

const strengths = [
  { icon: BrainCircuit, label: 'Analytical thinking', note: 'Problem-solving' },
  { icon: Code2, label: 'Software development', note: 'Technical learning' },
  { icon: RefreshCcw, label: 'Adaptability', note: 'Continuous improvement' },
  { icon: Users, label: 'Collaboration', note: 'Teamwork' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-[#20231f]/10 bg-[#f5f3ed] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.65 }}>
          <p className="eyebrow mb-8">01 / About</p>
          <h2 className="display-font max-w-5xl text-[clamp(3.2rem,7.8vw,7.7rem)] leading-[0.87] tracking-[-0.055em]">
            Curious by nature.
            <span className="block pl-[7vw] pt-3 italic text-[#75816c]">Driven to build meaningful technology.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[0.38fr_0.62fr] lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="flex flex-col justify-between">
            <p className="max-w-xs text-sm leading-7 text-[#71766d]">
              A developing engineer with a curiosity for technology, a practical mindset and a focus on work that matters.
            </p>
            <div className="mt-10 hidden border-l border-[#89927f] pl-5 lg:block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#77806f]">My approach</span>
              <p className="display-font mt-3 text-3xl italic leading-tight text-[#3d443b]">Learn deeply.<br />Build thoughtfully.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.65, delay: 0.08 }}
            className="max-w-3xl space-y-5 border-l border-[#20231f]/10 pl-6 sm:pl-9">
            <p className="text-lg leading-8 text-[#4c5149] sm:text-xl sm:leading-9">
              I’m a Computer Science &amp; Engineering (AI &amp; ML) graduate-in-progress at Paavai Engineering College, with a strong interest in software development and emerging technologies.
            </p>
            <p className="text-sm leading-7 text-[#73776f] sm:text-base sm:leading-8">
              I enjoy building practical solutions that combine problem-solving, intelligent systems and full-stack development. Through academic projects and continuous learning, I’m developing my skills in designing, developing and improving applications that address real-world challenges.
            </p>
            <p className="text-sm leading-7 text-[#73776f] sm:text-base sm:leading-8">
              I’m passionate about exploring new technologies, strengthening my technical expertise and collaborating with others to turn ideas into impactful solutions. I’m currently seeking opportunities to contribute to real-world projects and grow as a software engineer.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-[#20231f]/15 pt-5 sm:mt-20">
          <p className="eyebrow mb-2">Core strengths</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map(({ icon: Icon, label, note }, index) => (
              <motion.div key={label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}
                className="strength-row group flex items-center gap-4 border-b border-[#20231f]/10 py-5 sm:pr-5 lg:border-b-0 lg:border-r lg:py-6 lg:pl-5 lg:first:pl-0 lg:last:border-r-0">
                <span className="font-mono text-[10px] text-[#92978c]">0{index + 1}</span>
                <Icon size={17} strokeWidth={1.5} className="shrink-0 text-[#75816c] transition-transform group-hover:scale-110" />
                <span>
                  <span className="block text-sm font-semibold text-[#353a33]">{label}</span>
                  <span className="mt-1 block text-xs text-[#81857d]">{note}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
