import Nav from '../sections/Nav'
import Hero from '../sections/Hero'
import Disciplines from '../sections/Disciplines'
import Method from '../sections/Method'
import Standards from '../sections/Standards'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Disciplines />
      <Method />
      <Standards />
      <Contact />
      <Footer />
    </main>
  )
}
