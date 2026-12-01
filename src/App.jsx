import React from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Testimonials from './components/sections/Testimonials'
import Blog from './components/sections/Blog'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import EngineeringSketchBackground from './components/backgrounds/EngineeringSketchBackground'
import ScrollMarginDecor from './components/backgrounds/ScrollMarginDecor'

const App = () => {
  return (
    <div className='min-h-screen relative text-slate-900 dark:text-slate-100'>
      <EngineeringSketchBackground />
      <ScrollMarginDecor />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Testimonials />
        <Blog />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App