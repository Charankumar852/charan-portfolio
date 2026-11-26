
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  Trophy,
  Award,
  ExternalLink,
  CalendarDays,
} from 'lucide-react'

import {
  experience,
  achievements,
  certifications,
} from '../data/professional'

function SectionHeading({ label, title }) {
  return (
    <div className="mb-10">
      <span className="text-sm font-semibold uppercase
        tracking-widest text-indigo-500">
        {label}
      </span>

      <h2 className="mt-3 text-3xl md:text-4xl font-bold
        font-['Space_Grotesk']">
        {title}
      </h2>

      <div className="mt-5 w-20 h-1 rounded-full bg-indigo-500" />
    </div>
  )
}

function ExperienceSection() {
  if (!experience.length) return null

  return (
    <section id="experience" className="mb-24">
      <SectionHeading
        label="Professional Journey"
        title="Experience."
      />

      <div className="space-y-5">
        {experience.map((item, index) => (
          <motion.article
            key={`${item.company}-${item.role}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 md:p-8 rounded-2xl
              bg-[var(--bg-card)]
              border border-[var(--border-color)]"
          >
            <div className="flex flex-col sm:flex-row
              sm:justify-between gap-4">

              <div>
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness
                    size={22}
                    className="text-indigo-500"
                  />
                  <h3 className="text-xl font-bold">
                    {item.role}
                  </h3>
                </div>

                <p className="mt-2 text-indigo-500 font-medium">
                  {item.company}
                </p>
              </div>

              <span className="text-sm text-[var(--text-secondary)]
                flex items-center gap-2">
                <CalendarDays size={16} />
                {item.period}
              </span>
            </div>

            <p className="mt-5 leading-relaxed
              text-[var(--text-secondary)]">
              {item.description}
            </p>

            {item.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs
                      bg-[var(--bg-primary)]
                      border border-[var(--border-color)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function AchievementsSection() {
  if (!achievements.length) return null

  return (
    <section id="achievements" className="mb-24">
      <SectionHeading
        label="Milestones"
        title="Achievements."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((item, index) => (
          <motion.article
            key={`${item.title}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl
              bg-[var(--bg-card)]
              border border-[var(--border-color)]
              hover:border-indigo-500/60
              transition-colors"
          >
            <Trophy className="text-indigo-500" size={26} />

            <h3 className="mt-5 font-bold text-lg">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {item.description}
            </p>

            {item.date && (
              <p className="mt-4 text-xs text-indigo-500">
                {item.date}
              </p>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function CertificationsSection() {
  if (!certifications.length) return null

  return (
    <section id="certifications">
      <SectionHeading
        label="Professional Learning"
        title="Certifications."
      />

      <div className="grid md:grid-cols-2 gap-5">
        {certifications.map((item, index) => (
          <motion.article
            key={`${item.name}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl
              bg-[var(--bg-card)]
              border border-[var(--border-color)]
              flex items-start justify-between gap-4"
          >
            <div>
              <Award className="text-indigo-500" size={26} />

              <h3 className="mt-4 font-bold text-lg">
                {item.name}
              </h3>

              <p className="mt-2 text-sm
                text-[var(--text-secondary)]">
                {item.provider}
              </p>

              {item.date && (
                <p className="mt-2 text-xs text-indigo-500">
                  {item.date}
                </p>
              )}
            </div>

            {item.credentialUrl && (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.name} credential`}
                className="text-indigo-500 hover:text-indigo-400"
              >
                <ExternalLink size={19} />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default function Professional() {
  const hasContent =
    experience.length > 0 ||
    achievements.length > 0 ||
    certifications.length > 0

  if (!hasContent) return null

  return (
    <div className="py-24 md:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <ExperienceSection />
        <AchievementsSection />
        <CertificationsSection />
      </div>
    </div>
  )
}
