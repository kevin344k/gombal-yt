'use client';

export default function FeaturesSection() {
  const features = [
    {
      icon: '🎨',
      title: 'DISEÑO PROFESIONAL',
      description: 'Mapas detallados y realistas enfocados en Guayaquil',
    },
    {
      icon: '⚡',
      title: 'OPTIMIZADO',
      description: 'Bajo impacto de rendimiento en tu servidor',
    },
    {
      icon: '🔧',
      title: 'FÁCIL IMPLEMENTACIÓN',
      description: 'Instalación rápida y sencilla en tu servidor GTA',
    },
    {
      icon: '👥',
      title: 'COMUNIDAD ACTIVA',
      description: 'Acceso a una comunidad de desarrolladores en Discord',
    },
    {
      icon: '📱',
      title: 'SOPORTE TÉCNICO',
      description: 'Asistencia dedicada para resolver cualquier problema',
    },
    {
      icon: '♻️',
      title: 'ACTUALIZACIONES',
      description: 'Mejoras y correcciones continuas según feedback',
    },
  ];

  return (
    <section className="py-24 bg-dark-gta relative">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-gta via-transparent to-accent-gta"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            ¿POR QUÉ ELEGIR GOMBALYT?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gta to-transparent mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Confiabilidad, calidad y profesionalismo en cada proyecto
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-xl bg-gradient-to-b from-black/60 to-black/30 border-2 border-accent-gta/30 hover:border-accent-gta transition-all duration-500 hover:shadow-2xl hover:shadow-accent-gta/40 transform hover:-translate-y-2"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black text-white mb-3 uppercase tracking-wider group-hover:text-accent-gta transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
