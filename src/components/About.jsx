import { useInView } from '../hooks/useInView'

const values = [
  { icon: '◈', title: 'Excelencia', desc: 'Productos de primera calidad y técnicas actualizadas con las últimas tendencias mundiales.' },
  { icon: '◇', title: 'Calidez', desc: 'Un espacio donde te sientes especial desde el momento en que entras hasta que te vas.' },
  { icon: '◆', title: 'Formación', desc: 'Más de 8 años formando profesionales que transforman vidas a través de la belleza.' },
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="nosotras" className="py-28 bg-cream overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          {/* Left — Visual */}
          <div className={`relative transition-all duration-1000 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            {/* Main block */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full bg-nude/30" />
              <div className="relative bg-gradient-to-br from-nude via-soft-pink to-blush/30 aspect-square flex items-center justify-center overflow-hidden">
                {/* Abstract portrait representation */}
                <svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background */}
                  <rect width="300" height="300" fill="url(#grad1)"/>
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E8D5C4"/>
                      <stop offset="100%" stopColor="#D4A5A5"/>
                    </linearGradient>
                  </defs>
                  {/* Silhouette */}
                  <ellipse cx="150" cy="110" rx="55" ry="60" fill="#C9A96E" opacity="0.3"/>
                  <ellipse cx="150" cy="220" rx="75" ry="85" fill="#B8924A" opacity="0.2"/>
                  {/* Decorative lines */}
                  <line x1="50" y1="50" x2="250" y2="250" stroke="#C9A96E" strokeWidth="0.5" opacity="0.3"/>
                  <line x1="250" y1="50" x2="50" y2="250" stroke="#C9A96E" strokeWidth="0.5" opacity="0.3"/>
                  <circle cx="150" cy="150" r="80" stroke="#C9A96E" strokeWidth="0.5" fill="none" opacity="0.4"/>
                  <circle cx="150" cy="150" r="120" stroke="#C9A96E" strokeWidth="0.5" fill="none" opacity="0.2"/>
                  {/* Text */}
                  <text x="150" y="155" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="14" fill="#2C1810" opacity="0.6" fontStyle="italic">
                    Margarita Giraldo
                  </text>
                  <text x="150" y="172" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="8" fill="#8B7355" opacity="0.5" letterSpacing="3">
                    NAIL ARTIST
                  </text>
                </svg>

                {/* Gold frame corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold" />
              </div>
            </div>

            {/* Floating stat */}
            <div className="absolute -right-10 bottom-16 bg-dark-brown px-8 py-6 shadow-2xl">
              <p className="font-display text-4xl text-gold font-light">+8</p>
              <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-cream/60 mt-1">Años de<br/>trayectoria</p>
            </div>
          </div>

          {/* Right — Content */}
          <div className={`transition-all duration-1000 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <p className="section-label mb-5">Nuestra historia</p>
            <h2 className="font-display text-5xl font-light text-dark-brown mb-6 leading-tight">
              Pasión convertida<br />en <em className="text-gold">arte</em>
            </h2>
            <div className="w-12 h-px bg-gold mb-8" />

            <p className="font-sans text-sm leading-relaxed text-warm-gray mb-6">
              Soy Margarita Giraldo, nail artist y educadora apasionada por transformar manos en lienzos.
              Con más de 8 años de experiencia, fundé este espacio para que cada mujer se sienta
              extraordinaria en cada detalle.
            </p>
            <p className="font-sans text-sm leading-relaxed text-warm-gray mb-12">
              Mi academia nació del deseo de compartir todo lo que aprendí, formando generaciones
              de manicuristas profesionales que hoy brillan por todo Colombia.
            </p>

            {/* Values */}
            <div className="flex flex-col gap-8">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className={`flex gap-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: `${500 + i * 150}ms` }}
                >
                  <span className="font-display text-2xl text-gold/70 flex-shrink-0 mt-1">{v.icon}</span>
                  <div>
                    <h4 className="font-serif text-lg text-dark-brown mb-1">{v.title}</h4>
                    <p className="font-sans text-xs text-warm-gray leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
