# ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ - Landing Page

Landing page profesional para vender desarrollos 3D de mapas para GTA Roleplay.

## 🚀 Características

- ✅ Diseño moderno y responsive
- ✅ Dark theme enfocado en GTA
- ✅ Sección de portafolio con proyectos
- ✅ Paquetes de precios personalizables
- ✅ Integración con Discord
- ✅ Redes sociales
- ✅ Optimizado para SEO
- ✅ Componentes reutilizables

## 📋 Requisitos

- Node.js 18+
- npm o yarn

## 🛠️ Instalación

1. **Clona el repositorio o abre la carpeta del proyecto**

```bash
cd /Users/macmini/Documents/proys/web-influencer-gta
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Ejecuta el servidor de desarrollo**

```bash
npm run dev
```

4. **Abre tu navegador**

```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
web-influencer-gta/
├── app/
│   ├── layout.jsx          # Layout principal
│   ├── page.jsx            # Página de inicio
│   └── globals.css         # Estilos globales
├── components/
│   ├── Header.jsx          # Navegación
│   ├── HeroSection.jsx     # Sección hero
│   ├── PortfolioSection.jsx # Galería de proyectos
│   ├── FeaturesSection.jsx # Características
│   ├── PricingSection.jsx  # Paquetes de precios
│   ├── CTASection.jsx      # Call to action
│   └── Footer.jsx          # Pie de página
├── data/
│   └── socialMedia.json    # Información de redes sociales
├── images/
│   └── logo.jpeg           # Tu logo
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## ⚙️ Configuración

### Personalizar datos

Edita el archivo `data/socialMedia.json` con tus redes sociales y enlaces:

```json
{
  "brand": {
    "name": "ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ",
    "description": "Tu descripción"
  },
  "socialMedia": [
    {
      "name": "YouTube",
      "url": "tu-url-aqui",
      "icon": "youtube",
      "color": "#FF0000"
    }
    // más redes...
  ],
  "discord": {
    "name": "Servidor Discord",
    "url": "tu-url-discord"
  }
}
```

### Cambiar colores y tema

Edita `tailwind.config.js` para personalizar los colores:

```javascript
colors: {
  'gombal': { /* tus colores */ },
  'dark-gta': '#0a0e27',
  'accent-gta': '#ff006e',
}
```

### Actualizar productos

En `components/PortfolioSection.jsx`, edita el array `projects` con tus productos.

En `components/PricingSection.jsx`, edita el array `packages` con tus paquetes.

## 📱 Responsive

- ✅ Mobile first
- ✅ Tabletas
- ✅ Pantallas grandes

## 🎯 SEO

- Metadatos dinámicos
- Estructura semántica HTML
- Open Graph integrado

## 🚀 Deploy

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Build para producción

```bash
npm run build
npm start
```

## 📝 Notas

- Actualiza las URLs de Discord y redes sociales en `data/socialMedia.json`
- Reemplaza las imágenes de ejemplo con tus propias imágenes
- Personaliza los textos según tu marca
- Prueba en diferentes dispositivos

## 🤝 Soporte

Para ayuda o preguntas sobre tu proyecto, revisa la documentación de:
- [Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📄 Licencia

Proyecto personalizado para ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ
