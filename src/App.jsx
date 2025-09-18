import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Hero from './pages/Hero'
import Features from './pages/Features'
import TestimonialCard from './pages/Testimonials'
import Cta from './pages/cta'
import SmoothScrollWrapper from './component/SmoothScrollWrapper'
import FAQ from './pages/fqa'
import Footer from './pages/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <SmoothScrollWrapper >
<Hero id="training" />
<section id="features"><Features /></section>
<section id="testimonials"><TestimonialCard /></section>
<section id="apply"><Cta /></section>
<section id="faq"><FAQ /></section>
<Footer />
</SmoothScrollWrapper>
  )
}

export default App
