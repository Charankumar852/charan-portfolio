
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { skillCategories } from '../data/skills'

export default function Skills() {
  return (
    <section
      id="skills"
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
          className="max-w-2xl mb-14"
        >

          <span className="text-sm font-semibold
            uppercase tracking-widest text-indigo-500">
            My Technical Stack
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl
            font-bold font-['Space_Grotesk']
            text-[var(--text-primary)]">
            Technical <span className="text-indigo-500">Skills.</span>
          </h2>

          <div className="mt-5 w-20 h-1
            rounded-full bg-indigo-500" />

          <p className="mt-6 text-base md:text-lg
            leading-relaxed text-[var(--text-secondary)]">
            Technologies and tools I use while learning,
            developing applications and strengthening
            my software engineering fundamentals.
          </p>

        </motion.div>

        {/* Skill categories */}
        <div className="grid sm:grid-cols-2
          xl:grid-cols-4 gap-5">

          {skillCategories.map((category, index) => {
            const Icon = category.icon

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative p-6 rounded-2xl
                  border border-[var(--border-color)]
                  bg-[var(--bg-card)]
                  hover:border-indigo-500/60
                  hover:-translate-y-2
                  transition-all duration-300"
              >

                {/* Category icon */}
                <div className="flex items-center
                  justify-between">

                  <div className="w-12 h-12 rounded-xl
                    flex items-center justify-center
                    bg-indigo-500/10 text-indigo-500">
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[var(--text-secondary)]
                    group-hover:text-indigo-500
                    transition-colors"
                  />

                </div>

                <h3 className="mt-6 text-lg font-semibold
                  text-[var(--text-primary)]">
                  {category.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm
                  leading-relaxed
                  text-[var(--text-secondary)]">
                  {category.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 space-y-3">

                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl
                        bg-[var(--bg-primary)]
                        border border-[var(--border-color)]
                        hover:border-indigo-500/50
                        transition-colors"
                    >

                      <p className="text-sm font-semibold
                        text-[var(--text-primary)]">
                        {skill.name}
                      </p>

                      <p className="mt-1 text-xs
                        text-[var(--text-secondary)]">
                        {skill.detail}
                      </p>

                    </div>
                  ))}

                </div>

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}