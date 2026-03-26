import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Heder from './components/Heder'
import Footer from './components/Home/Footer'
import HeroPages from './pages/Home/HeroPages'
import AboutPages from './pages/AboutPages'
// import TrendingGames from './components/TrendingGames'
// import Features from './components/Features'
// import Portfolio from './components/Portfolio'
import Contact from './components/Home/Contact'
// import Heroo from './components/Heroo'


function App() {
  return (
    <div className="bg-[#070320] min-h-screen">
      <Heder />
      <Routes>
        <Route path='/' element={<HeroPages />} />
        <Route path='/about' element={<AboutPages />} />
        {/* <Route path='/portfolio' element={<Portfolio />} /> */}
        {/* <Route path='/news' element={<>News Page</>} />
        <Route path='/contact' element={<>Contact Page</>} /> */}
      </Routes>
      {/* <Heroo />
      <TrendingGames />
      <Features /> */}
      <Contact />
      <Footer />
    </div>
  )
}

export default App