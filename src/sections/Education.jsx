
import { motion } from 'framer-motion'
import { GraduationCap, CalendarDays, MapPin } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering – AI & ML',
    institution: 'Malla Reddy Engineering College and Management Sciences',
    period: 'November 2022 – June 2026',
    score: 'CGPA: 7.5 / 10',
    location: 'Hyderabad, Telangana',
  },
  {
    degree: 'Intermediate',
    specialization: 'Higher Secondary Education',
    institution: 'Narayana Junior College',
    period: 'June 2020 – June 2022',
    score: '955 / 1000',
    location: 'Telangana',
  },
  {
    degree: 'Secondary School Certificate',
    specialization: 'SSC',
    institution: 'Little Star School',
    period: 'Completed March 2020',
    score: 'CGPA: 10 / 10',
    location: 'Telangana',
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 md:py-32 px-6 lg:px-10
      bg-[var(--bg-primary)]"
    >
     <div className="max-w-7xl mx-auto">

        <div className="mb-14">
          <span className="text-sm font-semibold uppercase
            tracking-widest text-indigo-500">
            Academic Journey
          </span>

         <h2
  className="mt-3 text-4xl md:text-5xl font-bold font-['Space_Grotesk'] text-left"
>
  My <span className="text-indigo-500">Education.</span>
</h2>

          <div className="mt-5 w-20 h-1 rounded-full bg-indigo-500" />

          <p className="mt-6 max-w-2xl text-[var(--text-secondary)]
            leading-relaxed">
            My academic journey has helped me build a foundation
            in computer science, programming and problem-solving.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-7 top-5 bottom-5
            w-px bg-indigo-500/30" />

          <div className="space-y-8">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative pl-14 md:pl-20"
              >
                {/* Timeline marker */}
                <div className="absolute left-0 top-5 w-10 h-10
                  md:w-14 md:h-14 rounded-xl
                  bg-indigo-500/10 border border-indigo-500/30
                  flex items-center justify-center
                  text-indigo-500 z-10">
                  <GraduationCap size={24} />
                </div>

                <div className="p-6 md:p-8 rounded-2xl
                  bg-[var(--bg-card)]
                  border border-[var(--border-color)]
                  hover:border-indigo-500/50
                  transition-colors duration-300">

                  <div className="flex flex-wrap items-center
                    justify-between gap-3">

                    <span className="text-xs font-semibold
                      uppercase tracking-wider text-indigo-500">
                      {item.score}
                    </span>

                    <span className="inline-flex items-center gap-2
                      text-xs text-[var(--text-secondary)]">
                      <CalendarDays size={14} />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl md:text-2xl font-bold">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-indigo-500 font-medium">
                    {item.specialization}
                  </p>

                  <p className="mt-4 text-sm md:text-base
                    text-[var(--text-secondary)]">
                    {item.institution}
                  </p>

                  <div className="mt-4 flex items-center gap-2
                    text-xs text-[var(--text-secondary)]">
                    <MapPin size={14} />
                    {item.location}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
