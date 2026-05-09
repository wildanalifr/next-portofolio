import Navbar from './components/Navbar'
import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Contact from './sections/Contact'
import Works from './sections/Works'

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Works />
        <Contact />
      </main>
    </>
  )
}
