import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from './components/Modal'
import FeatureStripe from './components/FeatureStripe'
import PhoneMockup from './components/PhoneMockup'

import goodAfternoon from './assets/good-afternoon.png'
import studentUnion from './assets/student-union.png'

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false)

  return (
    <div className="font-sans antialiased text-white bg-black min-h-screen">
      <style>{`
        .rainbow-text {
          background: linear-gradient(90deg,#ff004d,#ff7a00,#ffef00,#00d084,#00b4ff,#7a00ff,#ff004d);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rainbow 6s linear infinite;
          font-weight: 800;
          display: inline-block;
        }
      `}</style>

      <header className="fixed w-full z-30 bg-black/80 border-b border-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="text-white font-bold tracking-wide text-lg">Butlr</a>
          <nav className="flex gap-4 items-center text-sm">
            <a href="#hero" className="hover:opacity-90">About</a>
            <button onClick={() => setModalOpen(true)} className="px-4 py-2 rounded bg-white text-black font-semibold hover:opacity-90">Get in touch</button>
          </nav>
        </div>
      </header>

      <main className="pt-28">
        <section id="hero" className="max-w-6xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.h1 initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl leading-tight">
              <span className="rainbow-text">Your Campus Assistant</span>
            </motion.h1>
            <p className="mt-6 max-w-xl text-lg text-gray-300">Butlr centralises Students' Union services into just one platform — clubs, governance, activities and admin tools.</p>
            <div className="mt-8 flex gap-4">
              <a href="#features" className="px-5 py-3 rounded-lg text-sm border border-gray-700 hover:bg-gray-900">Learn More</a>
              <button onClick={() => setModalOpen(true)} className="px-5 py-3 rounded-lg text-sm bg-white text-black hover:opacity-90">Request Demo</button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <PhoneMockup src={goodAfternoon} alt="Good Afternoon screen" />
          </div>
        </section>

        <FeatureStripe title="Governance" text="Direct interaction with SU governance and support services." image={studentUnion} flip={false} />
        <FeatureStripe title="Activities" text="Gamified student activities with points and badges." image={goodAfternoon} flip={true} />
        <FeatureStripe title="Admin Tools" text="Central dashboard for organisers and SU teams." image={studentUnion} flip={false} />

        <section id="cta" className="bg-gradient-to-r from-purple-900 via-indigo-900 to-black py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Shape the future of Student Unions</h2>
            <p className="mt-4 text-gray-300">Join Butlr and bring your campus to life with one digital platform.</p>
            <div className="mt-8">
              <button onClick={() => setModalOpen(true)} className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90">Request Demo</button>
            </div>
          </div>
        </section>

        <footer className="max-w-6xl mx-auto px-6 py-12 text-center text-gray-500">© {new Date().getFullYear()} Butlr — Your Campus Assistant</footer>
      </main>

      {isModalOpen && <Modal onClose={() => setModalOpen(false)} endpoint={'/api/lead'} />}
    </div>
  )
}
