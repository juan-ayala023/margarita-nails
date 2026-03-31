import { useInView } from '../hooks/useInView'

const services = [
  {
    icon: '◈',
    name: 'Manicure Premium',
    desc: 'Cuidado completo de tus manos con productos de alta gama. Cutículas, limado y esmaltado profesional.',
    price: 'Desde $35.000',
    duration: '60 min',
    tag: 'Más solicitado',
  },
  {
    icon: '◇',
    name: 'Semipermanente',
    desc: 'Esmaltado de larga duración con acabado impecable. Dura hasta 4 semanas sin despegarse.',
    price: 'Desde $55.000',
    duration: '75 min',
    tag: null,
  },
  {
    icon: '◆',
    name: 'Extensiones Soft Gel',
    desc: 'Uñas esculpidas con gel suave, naturales y duraderas. Personalizamos la forma y longitud.',
    price: 'Desde $90.000',
    duration: '120 min',
    tag: 'Tendencia',
  },
  {
    icon: '◉',
    name: 'Nail Art & Diseño',
    desc: 'Arte a mano alzada, stamping, efectos cromados, mármol y diseños exclusivos para cada ocasión.',
    price: 'Desde $20.000',
    duration: '30 min',
    tag: null,
  },
  {
    icon: '◈',
    name: 'Spa de Manos',
    desc: 'Ritual completo: exfoliación, hidratación profunda, masaje y tratamiento de parafina.',
    price: 'Desde $65.000',
    duration: '90 min',
    tag: null,
  },
  {
    icon: '◇',
    name: 'Pedicure Spa',
    desc: 'Baño de pies, exfoliación, hidratación y esmaltado. Un lujo que mereces de pies a cabeza.',
    price: 'Desde $50.000',
    duration: '80 min',
    tag: null,
  },
]

export default function Services() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="servicios" className="py-28 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="section-label mb-5">Lo que ofrecemos</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-dark-brown mb-6">
            Nuestros <em className="text-gold">Servicios</em>
          </h2>
          <div className="gold-line" />
          <p className="font-sans text-sm text-warm-gray mt-6 max-w-lg mx-auto leading-relaxed">
            Cada servicio está diseñado para que salgas sintiéndote como la versión más elegante de ti misma.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-nude/40">
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`bg-cream p-10 group cursor-pointer relative overflow-hidden card-hover transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Tag */}
              {service.tag && (
                <span className="absolute top-6 right-6 font-sans text-[9px] tracking-[0.3em] uppercase bg-gold text-cream px-3 py-1">
                  {service.tag}
                </span>
              )}

              {/* Hover background */}
              <div className="absolute inset-0 bg-soft-pink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                {/* Icon */}
                <span className="font-display text-4xl text-gold/60 block mb-6 group-hover:text-gold transition-colors duration-500">
                  {service.icon}
                </span>

                <h3 className="font-serif text-xl font-medium text-dark-brown mb-3 group-hover:text-gold transition-colors duration-500">
                  {service.name}
                </h3>

                <p className="font-sans text-xs leading-relaxed text-warm-gray mb-8">
                  {service.desc}
                </p>

                <div className="flex items-center justify-between pt-5 border-t border-nude/60">
                  <span className="font-display text-lg font-light text-gold">{service.price}</span>
                  <span className="font-sans text-[10px] tracking-widest uppercase text-warm-gray/70">{service.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-14 transition-all duration-1000 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a href="#reservar" className="btn-primary">
            Reservar mi servicio
          </a>
        </div>
      </div>
    </section>
  )
}
