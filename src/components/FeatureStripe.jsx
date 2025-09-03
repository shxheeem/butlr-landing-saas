import React from 'react'
import { motion } from 'framer-motion'
import PhoneMockup from './PhoneMockup'

export default function FeatureStripe({ title, text, image, flip }) {
  return (
    <section className={`py-20 ${flip ? 'bg-black' : 'bg-gradient-to-r from-gray-900 to-black'}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className={`${flip ? 'md:order-2' : ''}`}>
          <motion.h2 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-3xl font-bold mb-4">{title}</motion.h2>
          <p className="text-gray-300 text-lg">{text}</p>
        </div>
        <div className={`${flip ? 'md:order-1' : ''} flex justify-center`}>
          <PhoneMockup src={image} alt={title} />
        </div>
      </div>
    </section>
  )
}
