
import Navbar from './components/Navbar'
import useTheme from './hooks/useTheme'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Projects from './sections/Projects'
import Professional from './sections/Professional'
import Contact from './sections/Contact'


function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Professional/>
       <Contact />

       
      </main>

    </div>
  )
}

export default App
