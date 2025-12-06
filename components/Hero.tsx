'use client'

export default function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-soft-blue to-light-blue px-4 py-20 overflow-hidden">
      {/* Animated floating boxes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-2xl animate-float shadow-2xl"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white opacity-10 rounded-xl animate-float-reverse shadow-2xl" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-white opacity-10 rounded-3xl animate-float shadow-2xl" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-18 h-18 bg-white opacity-10 rounded-2xl animate-float-reverse shadow-2xl" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-14 h-14 bg-white opacity-10 rounded-xl animate-float shadow-2xl" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-22 h-22 bg-white opacity-10 rounded-2xl animate-float-reverse shadow-2xl" style={{ animationDelay: '2.5s' }}></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center text-white z-10 relative animate-slide-in-up">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
          Organize Your Tasks, Simplify Your Life
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-95 max-w-2xl mx-auto drop-shadow-md">
          TaskFlow helps you manage your day, track progress, and boost productivity.
        </p>
        <button 
          onClick={scrollToContact}
          className="bg-white text-soft-blue px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-2xl hover:shadow-[0_20px_60px_rgba(74,144,226,0.4)] transform hover:-translate-y-2 hover:scale-105 animate-pulse-shadow cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </section>
  )
}

