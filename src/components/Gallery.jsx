import { useInView } from '../hooks/useInView'

// Gallery items with color-based nail art representations
const gallery = [
  { id: 1, label: 'Baby Boomer', colors: ['#F5E6D8', '#E8C4B8', '#F0DDD5'], span: 'row-span-2' },
  { id: 2, label: 'Chrome Effect', colors: ['#C9A96E', '#E8D4A8', '#B8924A'], span: '' },
  { id: 3, label: 'French Deluxe', colors: ['#FAF7F2', '#E8D5C4', '#C9A96E'], span: '' },
  { id: 4, label: 'Mármol Negro', colors: ['#2C1810', '#8B7355', '#C9A96E'], span: 'col-span-2' },
  { id: 5, label: 'Nude & Gold', colors: ['#E8D5C4', '#C9A96E', '#FAF7F2'], span: '' },
  { id: 6, label: 'Aurora Effect', colors: ['#D4A5A5', '#C9A96E', '#B8D4C8'], span: '' },
]

function GalleryCard({ item }) {
  return (
    <div className={`relative overflow-hidden group cursor-pointer ${item.span}`}>
      {/* Gradient art piece */}
      <div
        className="w-full h-full min-h-48"
        style={{
          background: `linear-gradient(135deg, ${item.colors[0]} 0%, ${item.colors[1]} 50%, ${item.colors[2]} 100%)`,
          minHeight: item.span === 'row-span-2' ? '420px' : item.span === 'col-span-2' ? '200px' : '200px',
        }}
      >
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%),
                            radial-gradient(circle at 70% 70%, rgba(0,0,0,0.1) 0%, transparent 40%)`,
        }} />

        {/* Nail shapes overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="80" height="100" viewBox="0 0 80 100" className="opacity-30 group-hover:opacity-50 transition-opacity duration-500">
            <rect x="15" y="20" width="50" height="70" rx="25" fill="rgba(255,255,255,0.5)"/>
            <rect x="22" y="24" width="18" height="22" rx="9" fill="rgba(255,255,255,0.6)"/>
          </svg>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-dark-brown/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <p className="font-display text-xl text-cream italic mb-2">{item.label}</p>
          <div className="w-8 h-px bg-gold mx-auto" />
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="galeria" className="py-28 bg-soft-pink/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <p className="section-label mb-4">Nuestro trabajo</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-dark-brown">
              Galería de <em className="text-gold">Arte</em>
            </h2>
          </div>
          <p className="font-sans text-xs text-warm-gray max-w-xs leading-relaxed">
            Cada diseño es único. Explora algunos de nuestros trabajos más recientes
            y encuentra tu próxima inspiración.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-3 gap-3 transition-all duration-1000 delay-300 ${inView ? 'opacity-100' : 'opacity-0'}`}
        >
          {gallery.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Instagram CTA */}
        <div className={`flex items-center justify-center gap-4 mt-14 transition-all duration-1000 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="h-px flex-1 max-w-32 bg-nude" />
          <a
            href="https://instagram.com/margaritagiraldo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 font-sans text-xs tracking-[0.3em] uppercase text-warm-gray hover:text-gold transition-colors duration-400"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            Ver más en Instagram
          </a>
          <div className="h-px flex-1 max-w-32 bg-nude" />
        </div>
      </div>
    </section>
  )
}
