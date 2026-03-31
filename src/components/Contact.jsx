import { useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', telefono: '', servicio: '', mensaje: '' })
  const [sent, setSent] = useState(false)
  const { ref, inView } = useInView(0.1)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Hola Margarita! 👋 Me gustaría reservar una cita.\n\n*Nombre:* ${form.nombre}\n*Teléfono:* ${form.telefono}\n*Servicio:* ${form.servicio}\n*Mensaje:* ${form.mensaje}`
    const encoded = encodeURIComponent(text)
    window.open(`https://wa.me/573001234567?text=${encoded}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contacto" ref={ref} className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

          {/* Left info */}
          <div className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-label mb-5">Escríbenos</p>
            <h2 className="font-display text-5xl font-light text-dark-brown mb-6">
              Reserva tu <em className="text-gold">cita</em>
            </h2>
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="font-sans text-sm text-warm-gray leading-relaxed mb-12">
              Cuéntanos qué servicio deseas y te confirmamos disponibilidad en menos de 2 horas.
              También puedes escribirnos directamente por WhatsApp.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-8">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  ),
                  label: 'Ubicación',
                  value: 'Colombia · Atención presencial y online',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  ),
                  label: 'WhatsApp',
                  value: '+57 300 123 4567',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                  ),
                  label: 'Instagram',
                  value: '@margaritagiraldo',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-5">
                  <div className="w-10 h-10 border border-nude flex items-center justify-center text-gold flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-sans text-[10px] tracking-widest uppercase text-warm-gray/60 mb-1">{item.label}</p>
                    <p className="font-serif text-base text-dark-brown">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div className="mt-12 p-8 bg-nude/20 border border-nude/40">
              <p className="section-label mb-4">Horarios de atención</p>
              <div className="flex flex-col gap-2">
                {[
                  ['Lunes – Viernes', '9:00 am – 7:00 pm'],
                  ['Sábados', '9:00 am – 5:00 pm'],
                  ['Domingos', 'Con cita previa'],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between items-center py-2 border-b border-nude/40 last:border-0">
                    <span className="font-sans text-xs text-warm-gray">{day}</span>
                    <span className="font-serif text-sm text-dark-brown">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right form */}
          <div
            id="reservar"
            className={`transition-all duration-1000 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="bg-soft-pink/20 border border-nude/60 p-10">
              <h3 className="font-display text-2xl text-dark-brown mb-8">Formulario de reserva</h3>

              {sent ? (
                <div className="text-center py-16">
                  <span className="font-display text-5xl text-gold block mb-4">✦</span>
                  <p className="font-serif text-xl text-dark-brown mb-2">¡Perfecto!</p>
                  <p className="font-sans text-sm text-warm-gray">Te redirigimos a WhatsApp. Pronto te confirmaremos tu cita.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {[
                    { name: 'nombre', label: 'Tu nombre', type: 'text', placeholder: 'Valentina Gómez' },
                    { name: 'telefono', label: 'WhatsApp', type: 'tel', placeholder: '+57 300 000 0000' },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-gray block mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full bg-transparent border-b border-nude focus:border-gold outline-none font-sans text-sm text-dark-brown py-3 placeholder:text-warm-gray/40 transition-colors duration-300"
                      />
                    </div>
                  ))}

                  {/* Service select */}
                  <div>
                    <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-gray block mb-2">
                      Servicio deseado
                    </label>
                    <select
                      name="servicio"
                      value={form.servicio}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-nude focus:border-gold outline-none font-sans text-sm text-dark-brown py-3 transition-colors duration-300 cursor-pointer appearance-none"
                    >
                      <option value="">Selecciona un servicio...</option>
                      <option>Manicure Premium</option>
                      <option>Semipermanente</option>
                      <option>Extensiones Soft Gel</option>
                      <option>Nail Art & Diseño</option>
                      <option>Spa de Manos</option>
                      <option>Pedicure Spa</option>
                      <option>Información sobre cursos</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-gray block mb-2">
                      Mensaje (opcional)
                    </label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      rows={3}
                      placeholder="¿Tienes alguna preferencia o fecha en mente?"
                      className="w-full bg-transparent border-b border-nude focus:border-gold outline-none font-sans text-sm text-dark-brown py-3 placeholder:text-warm-gray/40 resize-none transition-colors duration-300"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-dark mt-4 justify-center"
                  >
                    Reservar por WhatsApp
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
