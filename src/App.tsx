import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import Destinations from './sections/Destinations'
import Features from './sections/Features'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen bg-background text-text">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Destinations />
        <Features />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
