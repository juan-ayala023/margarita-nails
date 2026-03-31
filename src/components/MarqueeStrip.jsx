const items = [
  'Manicure Premium',
  '✦',
  'Nail Art',
  '✦',
  'Extensiones',
  '✦',
  'Semipermanente',
  '✦',
  'Soft Gel',
  '✦',
  'Cursos Profesionales',
  '✦',
  'Certificación',
  '✦',
  'Spa de Uñas',
  '✦',
]

export default function MarqueeStrip() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-dark-brown py-4 overflow-hidden border-y border-gold/20">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`font-sans text-[10px] tracking-[0.35em] uppercase mx-6 whitespace-nowrap ${
              item === '✦' ? 'text-gold' : 'text-cream/60'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
