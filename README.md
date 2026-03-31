# Margarita Giraldo · Nail Spa & Academia
**Landing Page Premium — Vite + React + Tailwind CSS**

---

## 🚀 Cómo iniciar el proyecto

### 1. Instalar dependencias
```bash
npm install
```

### 2. Correr en desarrollo
```bash
npm run dev
```
Abre `http://localhost:5173` en tu navegador.

### 3. Build para producción
```bash
npm run build
```

---

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx          # Navegación sticky con scroll effect
│   ├── Hero.jsx            # Sección hero con animaciones de entrada
│   ├── MarqueeStrip.jsx    # Banda animada de servicios
│   ├── Services.jsx        # Grid de servicios del spa
│   ├── Courses.jsx         # Sección Academia con 3 niveles de cursos
│   ├── Gallery.jsx         # Galería estilo editorial
│   ├── About.jsx           # Historia y valores de Margarita
│   ├── Testimonials.jsx    # Carrusel de testimonios
│   ├── Contact.jsx         # Formulario → WhatsApp + info de contacto
│   ├── Footer.jsx          # Footer completo con links
│   └── WhatsAppButton.jsx  # Botón flotante de WhatsApp con tooltip
├── hooks/
│   └── useInView.js        # Hook para animaciones al hacer scroll
├── App.jsx
├── main.jsx
└── index.css               # Tailwind + estilos globales personalizados
```

---

## ✏️ Personalización rápida

### Número de WhatsApp
Busca `573001234567` y reemplázalo por el número real en:
- `src/components/WhatsAppButton.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

### Precios de servicios
Edita el array `services` en `src/components/Services.jsx`

### Precios de cursos
Edita el array `courses` en `src/components/Courses.jsx`

### Colores principales
En `tailwind.config.js` están definidos los colores del tema:
- `cream`: fondo principal
- `gold`: dorado de accentos
- `nude`: tono nude suave
- `dark-brown`: marrón oscuro para textos y fondos

### Tipografías
Se usan de Google Fonts:
- **Cormorant Garamond** — textos serif principales
- **Cormorant** — display / headings grandes
- **Jost** — textos body, labels, botones

---

## 📱 Features incluidas

- ✅ Navbar sticky con efecto scroll + menú mobile
- ✅ Hero con animaciones staggered de entrada
- ✅ Banda marquee animada de servicios
- ✅ Sección servicios con hover effects
- ✅ Academia con 3 planes de cursos (tarjeta destacada)
- ✅ Galería editorial con hover overlay
- ✅ Sección "Sobre nosotras" con stats
- ✅ Slider de testimonios con controles
- ✅ Formulario de reserva → abre WhatsApp pre-llenado
- ✅ Botón flotante de WhatsApp con tooltip animado
- ✅ Scroll-triggered animations en todas las secciones
- ✅ Footer completo con links y redes
- ✅ Responsive móvil completo
- ✅ Paleta de color luxury (cream, nude, gold, brown)
- ✅ Tipografía editorial (Cormorant + Jost)

---

*Desarrollado por MarkFusion — AI & Fullstack Agency*
