export default function Testimonials() {
  const testimonials = [
    {
      quote: 'TaskFlow has completely transformed how I manage my daily tasks. The interface is clean, intuitive, and I love the progress tracking features.',
      author: 'Sarah Johnson',
      role: 'Product Manager',
    },
    {
      quote: 'As a team lead, TaskFlow\'s collaboration features have been a game-changer. We\'re more organized and productive than ever before.',
      author: 'Michael Chen',
      role: 'Engineering Lead',
    },
    {
      quote: 'The best productivity app I\'ve used. Simple yet powerful, and it helps me stay focused on what matters most.',
      author: 'Emily Rodriguez',
      role: 'Freelance Designer',
    },
  ]

  return (
    <section className="py-20 px-4 bg-light-gray relative overflow-hidden">
      {/* Decorative background boxes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-soft-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-light-blue/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark-gray mb-12">
          What Our Users Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-soft-blue hover:-translate-y-2 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Animated quote icon */}
              <div className="absolute top-4 right-4 text-soft-blue/10 group-hover:text-soft-blue/20 transition-colors duration-300">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
              
              {/* Glowing effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-soft-blue to-light-blue rounded-2xl opacity-0 group-hover:opacity-10 blur transition-opacity duration-500 -z-10"></div>
              
              <div className="relative z-10">
                <p className="text-dark-gray mb-6 leading-relaxed italic relative">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="border-t border-gray-300 pt-4 group-hover:border-soft-blue transition-colors duration-300">
                  <p className="text-soft-blue font-semibold text-lg group-hover:scale-105 transition-transform duration-300 inline-block">
                    {testimonial.author}
                  </p>
                  <p className="text-dark-gray text-sm opacity-75 mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

