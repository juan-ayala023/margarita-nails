import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const testimonials = [
  {
    name: 'Valentina M.',
    role: 'Clienta frecuente',
    text: 'Llevo 3 años viniendo al spa de Margarita y no cambio este lugar por nada. El ambiente es increíble, las técnicas perfectas y siempre salgo sintiéndome la más bella.',
    stars: 5,
    initial: 'V',
  },
  {
    name: 'Camila Rodríguez',
    role: 'Egresada del curso intermedio',
    text: 'Gracias a la academia de Margarita hoy tengo mi propio negocio. Su metodología es clara, práctica y muy completa. Totalmente recomendado si quieres ser manicurista profesional.',
    stars: 5,
    initial: 'C',
  },
  {
    name: 'Isabella Torres',
    role: 'Alumna del curso avanzado',
    text: 'El nivel de detalle que maneja Margarita en sus enseñanzas es impresionante. Aprendí técnicas que no había visto en ningún otro lugar y ya trabajo en un spa de lujo.',
    stars: 5,
    initial: 'I',
  },
  {
    name: 'Daniela Pérez',
    role: 'Clienta',
    text: 'Las extensiones que me hicieron quedaron espectaculares. Ya tengo más de 5 semanas y siguen perfectas. El servicio al cliente es de otra liga.',
    stars: 5,
    initial: 'D',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const { ref, inView } = useInView(0.2)

  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((p) => (p + 1) % testimonials.length)

  return (
    <section className="py-28 bg-nude/20" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="section-label mb-5">Lo que dicen ellas</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-dark-brown">
            <em className="text-gold">Testimonios</em>
          </h2>
          <div className="gold-line mt-6" />
        </div>

        {/* Testimonial card */}
        <div className={`transition-all duration-1000 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="relative bg-cream border border-nude p-12 md:p-16 text-center">
            {/* Quote mark */}
            <div className="font-display text-8xl text-gold/20 leading-none absolute top-4 left-8 select-none">"</div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: testimonials[active].stars }).map((_, i) => (
                <span key={i} className="text-gold text-sm">★</span>
              ))}
            </div>

            {/* Text */}
            <p className="font-serif text-xl md:text-2xl font-light text-dark-brown leading-relaxed mb-10 italic relative z-10 transition-all duration-500">
              "{testimonials[active].text}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <span className="font-display text-cream font-light">{testimonials[active].initial}</span>
              </div>
              <div className="text-left">
                <p className="font-serif text-sm text-dark-brown">{testimonials[active].name}</p>
                <p className="font-sans text-[10px] tracking-widest uppercase text-warm-gray">{testimonials[active].role}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 border border-nude hover:border-gold text-warm-gray hover:text-gold transition-all duration-300 flex items-center justify-center"
                aria-label="Anterior"
              >
                ←
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`transition-all duration-300 rounded-full ${i === active ? 'w-6 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-nude'}`}
                    aria-label={`Testimonio ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 border border-nude hover:border-gold text-warm-gray hover:text-gold transition-all duration-300 flex items-center justify-center"
                aria-label="Siguiente"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
