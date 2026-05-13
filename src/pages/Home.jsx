import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Work from '../components/Work'
import About from '../components/About'
import Services from '../components/Services'
import Team from '../components/Team'
import Contact from '../components/Contact'

export default function Home({ openBooking }) {
  return (
    <main className="relative">
      <Navbar openBooking={openBooking} />
      <Hero openBooking={openBooking} />
      <Work />
      <About />
      <Services openBooking={openBooking} />
      <Team />
      <Contact />
    </main>
  )
}
