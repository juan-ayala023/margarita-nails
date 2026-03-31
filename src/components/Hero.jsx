import { useEffect, useRef } from 'react'

export default function Hero() {
  const lineRef = useRef(null)

  useEffect(() => {
    const line = lineRef.current
    if (line) {
      setTimeout(() => {
        line.style.width = '100%'
      }, 800)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large soft circle top right */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-nude/20" />
        {/* Small gold circle */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-gold shimmer" />
        <div className="absolute bottom-1/3 left-1/6 w-1 h-1 rounded-full bg-gold shimmer" style={{ animationDelay: '1s' }} />
        {/* Vertical line accent */}
        <div className="absolute left-[8%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-nude to-transparent" />
        {/* Large italic letter */}
        <div className="absolute -bottom-20 -right-10 font-display text-[300px] font-light text-nude/30 leading-none select-none">
          M
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-8">
          {/* Label */}
          <div className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Nail Spa & Academia · Colombia</span>
          </div>

          {/* Heading */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-light leading-[0.95] text-dark-brown">
              El arte<br />
              <em className="text-gold">de cuidar</em><br />
              tus manos
            </h1>
          </div>

          {/* Separator line animated */}
          <div className="overflow-hidden h-px">
            <div
              ref={lineRef}
              className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-1000 ease-out"
              style={{ width: '0%' }}
            />
          </div>

          {/* Desc */}
          <p
            className="font-sans text-sm leading-relaxed text-warm-gray max-w-md animate-fade-in-up"
            style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Experiencias de belleza donde cada detalle es un acto de amor propio.
            Servicios de nail spa de alta gama y formación profesional para manicuristas
            que quieren destacar.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.9s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <a href="#reservar" className="btn-dark">
              Reservar cita
            </a>
            <a href="#cursos" className="btn-primary">
              Ver cursos
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex gap-12 pt-4 animate-fade-in-up"
            style={{ animationDelay: '1.1s', opacity: 0, animationFillMode: 'forwards' }}
          >
            {[
              { num: '+8', label: 'años de experiencia' },
              { num: '+500', label: 'alumnas graduadas' },
              { num: '100%', label: 'satisfacción garantizada' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-display text-3xl font-light text-gold">{stat.num}</span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-warm-gray">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — decorative image card */}
        <div
          className="relative animate-fade-in"
          style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
        >
          {/* Main image card */}
          <div className="relative">
            {/* Frame decoration */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold/30" />

            {/* Gradient placeholder for image */}
            <div className="relative w-full aspect-[3/4] bg-gradient-to-br from-nude via-blush/40 to-soft-pink overflow-hidden">
              {/* Nail art illustration using CSS */}
              <div className="absolute inset-0 flex items-center justify-center">
                <NailIllustration />
              </div>

              {/* Overlay text */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-dark-brown/70 to-transparent">
                <p className="font-display text-2xl font-light text-cream italic">
                  "Cada uña, una obra de arte"
                </p>
                <p className="font-sans text-xs tracking-widest uppercase text-gold-light mt-2">
                  — Margarita Giraldo
                </p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -right-6 top-1/3 bg-cream border border-nude px-5 py-4 shadow-lg">
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-warm-gray">Certificada por</p>
            <p className="font-display text-lg font-light text-dark-brown mt-1">Nail Academy</p>
            <div className="w-6 h-px bg-gold mt-2" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.5s', opacity: 0, animationFillMode: 'forwards' }}>
        <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-warm-gray">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  )
}

// Simple decorative SVG nail illustration
function NailIllustration() {
  return (
    <svg width="260" height="340" viewBox="0 0 260 340" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hand silhouette - simplified elegant */}
      <ellipse cx="130" cy="240" rx="70" ry="90" fill="#E8D5C4" opacity="0.5"/>

      {/* Fingers */}
      {[50, 85, 115, 148, 175].map((x, i) => (
        <g key={i}>
          <rect
            x={x}
            y={120 + (i === 0 ? 30 : i === 4 ? 40 : i === 1 || i === 3 ? 15 : 0)}
            width={i === 0 ? 28 : 26}
            height={i === 0 ? 70 : i === 4 ? 65 : 85}
            rx="14"
            fill="#E8D5C4"
            opacity="0.7"
          />
          {/* Nail */}
          <rect
            x={x + 4}
            y={122 + (i === 0 ? 30 : i === 4 ? 40 : i === 1 || i === 3 ? 15 : 0)}
            width={i === 0 ? 20 : 18}
            height={i === 0 ? 28 : 30}
            rx="10"
            fill={['#C9A96E', '#D4A5A5', '#C9A96E', '#D4A5A5', '#C9A96E'][i]}
            opacity="0.85"
          />
          {/* Nail shine */}
          <rect
            x={x + 7}
            y={125 + (i === 0 ? 30 : i === 4 ? 40 : i === 1 || i === 3 ? 15 : 0)}
            width={4}
            height={8}
            rx="2"
            fill="white"
            opacity="0.4"
          />
        </g>
      ))}

      {/* Decorative dots */}
      {[0,1,2,3,4,5].map(i => (
        <circle key={i} cx={60 + i * 30} cy={90} r={2} fill="#C9A96E" opacity={0.4 + i * 0.1}/>
      ))}

      {/* Bottom floral accent */}
      <circle cx="130" cy="320" r="3" fill="#C9A96E" opacity="0.5"/>
      <circle cx="110" cy="318" r="2" fill="#D4A5A5" opacity="0.5"/>
      <circle cx="150" cy="318" r="2" fill="#D4A5A5" opacity="0.5"/>
    </svg>
  )
}
