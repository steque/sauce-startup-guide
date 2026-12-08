import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import Guide from './pages/Guide'
import Products from './pages/Products'
import Roadmap from './pages/Roadmap'
import Oem from './pages/Oem'
import Factory from './pages/Factory'
import Budget from './pages/Budget'
import Calculator from './pages/Calculator'
import Cases from './pages/Cases'
import Compliance from './pages/Compliance'
import Faq from './pages/Faq'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/products" element={<Products />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/oem" element={<Oem />} />
          <Route path="/factory" element={<Factory />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}