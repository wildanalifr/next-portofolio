import Navbar from './components/Navbar'
import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Hero />
        <About />
      </main>
    </>
  )
}
