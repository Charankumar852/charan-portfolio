
import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  Lightbulb,
  Rocket,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Problem Solving',
    description:
      'Strengthening logical thinking through Data Structures and Algorithms.',
  },
  {
    icon: Database,
    title: 'Backend Engineering',
    description:
      'Developing backend applications using Java, Spring Boot and SQL.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    description:
      'Exploring software architecture and modern engineering practices.',
  },
  {
    icon: Rocket,
    title: 'Building Projects',
    description:
      'Turning technical knowledge into practical software applications.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 lg:px-10
      bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase
            tracking-widest text-indigo-500">
            Get to know me
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl
            font-bold font-['Space_Grotesk']">
            About <span className="text-indigo-500">Me.</span>
          </h2>

          <div className="mt-5 w-20 h-1 rounded-full bg-indigo-500" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 mt-14">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <h3 className="text-2xl md:text-3xl font-semibold
              leading-snug">
              Engineering solutions through
              <span className="text-indigo-500">
                {' '}logic, creativity and curiosity.
              </span>
            </h3>

            <div className="mt-7 space-y-5 text-base md:text-lg
              leading-relaxed text-[var(--text-secondary)]">

              <p>
                I'm Charan Kumar, a Computer Science graduate
                 with a strong interest in
                software engineering and backend development.
              </p>

              <p>
                I work with Java, Spring Boot, SQL, Data
                Structures and Algorithms, and modern frontend
                technologies. I enjoy understanding how
                applications work internally and developing
                practical solutions through hands-on projects.
              </p>

              <p>
                My goal is to continuously strengthen my
                engineering fundamentals, write maintainable
                code, and contribute to building reliable
                software applications.
              </p>

            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 mt-8
                font-semibold text-indigo-500
                hover:gap-3 transition-all duration-300"
            >
              Explore my work
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

          {/* Highlight cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">

            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="p-6 rounded-2xl
                    bg-[var(--bg-card)]
                    border border-[var(--border-color)]
                    hover:border-indigo-500/60
                    hover:-translate-y-1
                    transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl
                    bg-indigo-500/10 text-indigo-500
                    flex items-center justify-center">
                    <Icon size={23} />
                  </div>

                  <h4 className="mt-5 font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed
                    text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}

          </div>
        </div>

        {/* Education highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 md:p-8 rounded-2xl
            border border-[var(--border-color)]
            bg-[var(--bg-card)]
            flex flex-col sm:flex-row
            sm:items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl
            bg-indigo-500/10 text-indigo-500
            flex items-center justify-center shrink-0">
            <GraduationCap size={29} />
          </div>

          <div>
            <span className="text-xs font-semibold
              uppercase tracking-widest text-indigo-500">
              Education
            </span>

            <h3 className="mt-2 text-lg md:text-xl font-semibold">
              B.Tech – Computer Science and Engineering
            </h3>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Artificial Intelligence and Machine Learning
            </p>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Malla Reddy Engineering College and Management Sciences
              · 2022 – 2026
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
