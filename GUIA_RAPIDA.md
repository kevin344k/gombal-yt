# 🚀 GUÍA RÁPIDA DE INICIO

## Paso 1: Instalar dependencias
```bash
npm install
```

## Paso 2: Actualizar tus datos
Edita estos archivos con tu información:

### 1. `data/socialMedia.json`
- Cambia las URLs de Discord, YouTube, Instagram, TikTok y Twitter
- Actualiza tu email y WhatsApp

### 2. `components/PortfolioSection.jsx`
- Edita el array `projects` con tus productos/mapas reales
- Cambia los precios y descripciones

### 3. `components/PricingSection.jsx`
- Edita el array `packages` con tus paquetes de venta

## Paso 3: Ejecutar en desarrollo
```bash
npm run dev
```

Luego abre: http://localhost:3000

## Paso 4: Personalizar el logo
- Tu logo `logo.jpeg` ya está en `images/`
- Si quieres cambiar el logo, reemplaza el archivo en `images/logo.jpeg`

## Estructura de Carpetas Principales

```
app/               → Páginas y layout
components/        → Componentes React reutilizables
data/             → JSON con información (redes, datos, etc.)
images/           → Tu logo y otros archivos de imagen
public/           → Archivos estáticos (si necesitas agregar más)
```

## Lo que incluye:

✅ Header con navegación
✅ Hero section con CTA
✅ Portafolio de proyectos (6 ejemplos)
✅ Sección de características
✅ 3 paquetes de precios
✅ Sección para unirse a Discord
✅ Enlaces a redes sociales
✅ Footer completo
✅ Diseño responsive
✅ Tema oscuro estilo GTA
✅ Animaciones y efectos

## Próximos pasos:

1. Instala las dependencias: `npm install`
2. Ejecuta: `npm run dev`
3. Personaliza el contenido
4. Cuando esté listo, despliega en Vercel o tu hosting preferido

## Comandos útiles:

```bash
npm run dev      # Iniciar desarrollo
npm run build    # Compilar para producción
npm start        # Iniciar servidor producción
npm run lint     # Verificar errores
```

¡Listo! Tu landing page está lista para personalizar. 🎉
