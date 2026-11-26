
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  ArrowUpRight,
  Download,
  Code2,
  Sparkles,
  Terminal,
} from 'lucide-react'

const technologies = [
  'Java',
  'Spring Boot',
  'DSA',
  'SQL',
  'React',
  'JavaScript',
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden
      bg-[var(--bg-primary)] pt-24 pb-16"
    >
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96
        bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80
        bg-purple-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto
        px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16
          items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* Availability label */}
            <div className="inline-flex items-center gap-2
              px-4 py-2 rounded-full
              border border-[var(--border-color)]
              bg-[var(--bg-card)] mb-8">

              <span className="w-2 h-2 rounded-full
                bg-green-500 animate-pulse" />

              <span className="text-sm text-[var(--text-secondary)]">
                Open to Software Engineering Opportunities
              </span>
            </div>

            {/* Introduction */}
            <p className="text-lg text-[var(--text-secondary)] mb-3">
              Hello, I'm
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl
              font-bold tracking-tight leading-tight
              font-['Space_Grotesk']">

              Charan
              <br />

              <span className="bg-gradient-to-r
                from-indigo-500 via-purple-500 to-blue-500
                bg-clip-text text-transparent">
                Kumar.
              </span>
            </h1>

            {/* Professional title */}
            <h2 className="text-xl md:text-2xl font-semibold
              mt-6 text-[var(--text-primary)]">
              Software Engineer
              <span className="text-indigo-500"> | </span>
              Java Developer
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base md:text-lg
              leading-relaxed text-[var(--text-secondary)]">
              Computer Science graduate passionate about building
              reliable software, solving complex problems, and
              developing scalable applications using Java,
              Spring Boot, Data Structures and Algorithms,
              and modern web technologies.
            </p>

            {/* Technology badges */}
            <div className="flex flex-wrap gap-2 mt-7">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 text-xs sm:text-sm
                    font-medium rounded-lg
                    border border-[var(--border-color)]
                    bg-[var(--bg-card)]
                    text-[var(--text-secondary)]
                    hover:border-indigo-500
                    hover:text-indigo-500
                    transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#projects"
                className="inline-flex items-center gap-2
                  px-6 py-3.5 rounded-xl
                  bg-indigo-600 text-white
                  font-semibold text-sm
                  hover:bg-indigo-700
                  hover:-translate-y-1
                  transition-all duration-300 shadow-lg
                  shadow-indigo-500/20"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume.pdf"
                download="Charan_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2
                  px-6 py-3.5 rounded-xl
                  border border-[var(--border-color)]
                  text-[var(--text-primary)]
                  font-semibold text-sm
                  hover:border-indigo-500
                  hover:text-indigo-500
                  hover:-translate-y-1
                  transition-all duration-300"
              >
                Download Resume
                <Download size={18} />
              </a>

            </div>

            {/* Social links */}
            <div className="flex items-center gap-5 mt-10">

              <span className="text-sm text-[var(--text-secondary)]">
                Find me on
              </span>

              <a
                href="https://github.com/Charankumar852"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-[var(--text-secondary)]
                  hover:text-indigo-500 transition-colors"
              >
                <Github size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/charan-kumar-kasimkota-301308278/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-[var(--text-secondary)]
                  hover:text-indigo-500 transition-colors"
              >
                <Linkedin size={22} />
              </a>

            </div>

          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >

            {/* Main visual card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-md"
            >

              <div className="absolute inset-0 bg-gradient-to-br
                from-indigo-500 to-purple-600
                rounded-3xl blur-2xl opacity-20" />

              <div className="relative rounded-3xl
                border border-[var(--border-color)]
                bg-[var(--bg-card)]
                shadow-2xl overflow-hidden">

                {/* Card header */}
                <div className="flex items-center justify-between
                  px-5 py-4 border-b
                  border-[var(--border-color)]">

                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>

                  <div className="flex items-center gap-2
                    text-xs text-[var(--text-secondary)]">
                    <Terminal size={14} />
                    developer.js
                  </div>

                  <Code2 size={17}
                    className="text-indigo-500" />
                </div>

                {/* Code window */}
                <div className="p-6 sm:p-8 font-mono text-sm
                  leading-8 overflow-x-auto">

                  <p className="text-purple-500">
                    const developer = {'{'}
                  </p>

                  <div className="pl-5">
                    <p>
                      <span className="text-indigo-500">name</span>
                      : <span className="text-green-500">'Charan Kumar'</span>,
                    </p>

                    <p>
                      <span className="text-indigo-500">role</span>
                      : <span className="text-green-500">'Software Engineer'</span>,
                    </p>

                    <p>
                      <span className="text-indigo-500">language</span>
                      : <span className="text-green-500">'Java'</span>,
                    </p>

                    <p>
                      <span className="text-indigo-500">framework</span>
                      : <span className="text-green-500">'Spring Boot'</span>,
                    </p>

                    <p>
                      <span className="text-indigo-500">mindset</span>
                      : <span className="text-green-500">'Problem Solver'</span>,
                    </p>

                    <p>
                      <span className="text-indigo-500">learning</span>
                      : <span className="text-green-500">'Always Growing'</span>
                    </p>
                  </div>

                  <p className="text-purple-500">{'}'};</p>

                  <p className="mt-5 text-[var(--text-secondary)]">
                    <span className="text-indigo-500">developer</span>
                    .buildFuture();
                  </p>

                  <span className="inline-block w-2 h-5
                    bg-indigo-500 animate-pulse" />

                </div>

                {/* Card footer */}
                <div className="flex items-center justify-between
                  px-6 py-4 border-t
                  border-[var(--border-color)]">

                  <div className="flex items-center gap-2">
                    <Sparkles size={16}
                      className="text-indigo-500" />
                    <span className="text-xs
                      text-[var(--text-secondary)]">
                      Building something meaningful
                    </span>
                  </div>

                  <span className="text-xs text-green-500">
                    Ready to build
                  </span>

                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
