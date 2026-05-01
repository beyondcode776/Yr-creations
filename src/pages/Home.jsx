import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Work from '../components/Work'
import About from '../components/About'
import Services from '../components/Services'
import Team from '../components/Team'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Work />
      <About />
      <Services />
      <Team />
      <Contact />
    </main>
  )
}
