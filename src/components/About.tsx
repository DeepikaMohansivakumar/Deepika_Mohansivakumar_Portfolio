import { motion } from 'framer-motion'
import { BrainCircuit, Code2, RefreshCcw, Users } from 'lucide-react'

const traits = [
  { icon: BrainCircuit, label: 'Analytical and problem-solving skills' },
  { icon: Code2, label: 'Software development and technical learning' },
  { icon: RefreshCcw, label: 'Adaptability and continuous improvement' },
  { icon: Users, label: 'Collaboration and teamwork' },
]

export default function About() {
  return (
    <section id="about" className="border-y border-[#20231f]/10 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-5">01 / About</p>
          <h2 className="section-title max-w-5xl">Curious by nature.<br /><span className="italic text-[#717b69]">Driven to build meaningful technology.</span></h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-slate-600 dark:text-slate-300"
          >
            <p className="text-lg leading-8 text-[#50554d] sm:text-xl">
              I’m a Computer Science &amp; Engineering (AI &amp; ML) graduate-in-progress at Paavai Engineering College,
              with a strong interest in software development and emerging technologies.
            </p>
            <p className="text-base leading-8 text-[#777b73]">
              I enjoy building practical solutions that combine problem-solving, intelligent systems and full-stack development.
              Through academic projects and continuous learning, I’m developing my skills in designing, developing and improving
              applications that address real-world challenges.
            </p>
            <p className="text-base leading-8 text-[#777b73]">
              I’m passionate about exploring new technologies, strengthening my technical expertise and collaborating with
              others to turn ideas into impactful solutions. I’m currently seeking opportunities to contribute to real-world
              projects and grow as a software engineer.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2"
          >
            {traits.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-start gap-2">
                <span className="rounded-lg bg-gradient-to-br from-electric/20 to-violet/20 p-2 text-electric">
                  <Icon size={18} />
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
