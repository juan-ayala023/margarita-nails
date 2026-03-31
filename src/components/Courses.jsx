import { useInView } from '../hooks/useInView'

const courses = [
  {
    level: 'Básico',
    name: 'Manicure Profesional',
    desc: 'Aprende las bases del manicure desde cero. Técnicas de limado, esmaltado tradicional y semipermanente con protocolos de bioseguridad.',
    duration: '16 horas',
    format: 'Presencial & Online',
    includes: ['Material incluido', 'Certificado', 'Acceso a comunidad', 'Seguimiento post-curso'],
    price: '$280.000',
    color: 'from-nude to-soft-pink',
    accent: 'text-blush',
  },
  {
    level: 'Intermedio',
    name: 'Nail Art & Diseño',
    desc: 'Domina el arte a mano alzada, stamping, efectos cromados, mármol y encapsulados. Eleva tu técnica al siguiente nivel.',
    duration: '24 horas',
    format: 'Presencial & Online',
    includes: ['Kit de herramientas', 'Certificado', '2 meses de mentoría', 'Galería de diseños'],
    price: '$450.000',
    color: 'from-nude to-gold-light/50',
    accent: 'text-gold',
    featured: true,
  },
  {
    level: 'Avanzado',
    name: 'Extensiones & Soft Gel',
    desc: 'Técnicas avanzadas de extensión con acrílico, polygel y soft gel. Estructuras, formas y diseños de nivel profesional.',
    duration: '40 horas',
    format: 'Presencial',
    includes: ['Kit profesional', 'Certificado internacional', 'Bolsa de empleo', 'Acceso vitalicio al material'],
    price: '$850.000',
    color: 'from-soft-pink to-nude',
    accent: 'text-blush',
  },
]

export default function Courses() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="cursos" className="py-28 bg-dark-brown relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/5 translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 right-[15%] font-display text-[200px] font-light text-gold/5 leading-none select-none -translate-y-1/2">
        A
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="section-label text-gold/60 mb-5">Formación profesional</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-cream mb-6">
            La <em className="text-gold">Academia</em>
          </h2>
          <div className="gold-line" />
          <p className="font-sans text-sm text-cream/50 mt-6 max-w-lg mx-auto leading-relaxed">
            Formamos manicuristas profesionales listas para brillar en el mercado.
            Más de 500 egresadas respaldan nuestra metodología.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
          {courses.map((course, i) => (
            <div
              key={course.name}
              className={`relative flex flex-col transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              } ${course.featured ? 'md:-mt-6 md:mb-0 z-10' : ''}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Featured badge */}
              {course.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 bg-gold px-6 py-1.5">
                  <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-dark-brown">Más popular</span>
                </div>
              )}

              <div className={`flex flex-col flex-1 ${course.featured ? 'bg-cream' : 'bg-dark-brown border border-gold/15'} p-10`}>
                {/* Level tag */}
                <span className={`font-sans text-[10px] tracking-[0.35em] uppercase mb-4 ${course.featured ? 'text-gold' : 'text-gold/60'}`}>
                  {course.level}
                </span>

                {/* Name */}
                <h3 className={`font-serif text-2xl font-medium mb-4 ${course.featured ? 'text-dark-brown' : 'text-cream'}`}>
                  {course.name}
                </h3>

                {/* Desc */}
                <p className={`font-sans text-xs leading-relaxed mb-8 ${course.featured ? 'text-warm-gray' : 'text-cream/50'}`}>
                  {course.desc}
                </p>

                {/* Details */}
                <div className={`flex gap-6 mb-8 pb-8 border-b ${course.featured ? 'border-nude/60' : 'border-gold/10'}`}>
                  <div>
                    <p className={`font-sans text-[9px] tracking-widest uppercase mb-1 ${course.featured ? 'text-warm-gray/60' : 'text-cream/30'}`}>Duración</p>
                    <p className={`font-serif text-lg font-light ${course.featured ? 'text-dark-brown' : 'text-cream'}`}>{course.duration}</p>
                  </div>
                  <div>
                    <p className={`font-sans text-[9px] tracking-widest uppercase mb-1 ${course.featured ? 'text-warm-gray/60' : 'text-cream/30'}`}>Modalidad</p>
                    <p className={`font-serif text-lg font-light ${course.featured ? 'text-dark-brown' : 'text-cream'}`}>{course.format}</p>
                  </div>
                </div>

                {/* Includes */}
                <ul className="flex flex-col gap-3 mb-10 flex-1">
                  {course.includes.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="text-gold text-xs">✦</span>
                      <span className={`font-sans text-xs ${course.featured ? 'text-warm-gray' : 'text-cream/60'}`}>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="mt-auto">
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className={`font-display text-3xl font-light ${course.featured ? 'text-gold' : 'text-gold'}`}>{course.price}</span>
                    <span className={`font-sans text-[10px] ${course.featured ? 'text-warm-gray' : 'text-cream/40'}`}>por persona</span>
                  </div>
                  <a
                    href="#contacto"
                    className={`w-full flex items-center justify-center gap-3 py-4 font-sans text-[11px] tracking-[0.3em] uppercase transition-all duration-400 ${
                      course.featured
                        ? 'bg-dark-brown text-cream hover:bg-gold hover:text-dark-brown'
                        : 'border border-gold/40 text-gold/80 hover:border-gold hover:text-gold'
                    }`}
                  >
                    Inscribirme
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className={`text-center font-sans text-xs text-cream/30 mt-12 tracking-wide transition-all duration-1000 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          Pagos en cuotas disponibles · Grupos reducidos para aprendizaje personalizado
        </p>
      </div>
    </section>
  )
}
