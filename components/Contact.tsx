'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', message: '' })
    alert('Thank you for your message! We\'ll get back to you soon.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-soft-blue/5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-light-blue/5 rounded-full blur-2xl"></div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark-gray mb-12">
          Get In Touch
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-500">
          <div className="group">
            <label htmlFor="name" className="block text-dark-gray font-medium mb-2 group-focus-within:text-soft-blue transition-colors duration-300">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-soft-blue/20 focus:border-soft-blue transition-all duration-300 shadow-sm focus:shadow-md bg-white hover:border-gray-400"
              placeholder="Your name"
            />
          </div>
          <div className="group">
            <label htmlFor="email" className="block text-dark-gray font-medium mb-2 group-focus-within:text-soft-blue transition-colors duration-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-soft-blue/20 focus:border-soft-blue transition-all duration-300 shadow-sm focus:shadow-md bg-white hover:border-gray-400"
              placeholder="your.email@example.com"
            />
          </div>
          <div className="group">
            <label htmlFor="message" className="block text-dark-gray font-medium mb-2 group-focus-within:text-soft-blue transition-colors duration-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-soft-blue/20 focus:border-soft-blue transition-all duration-300 shadow-sm focus:shadow-md bg-white hover:border-gray-400 resize-none"
              placeholder="Your message..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-soft-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-soft-blue/50 transform hover:-translate-y-1 hover:scale-[1.02] relative overflow-hidden group"
          >
            <span className="relative z-10">Send Message</span>
            <div className="absolute inset-0 bg-gradient-to-r from-soft-blue to-light-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </form>
      </div>
    </section>
  )
}

