'use client';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen relative overflow-hidden bg-dark-gta flex items-center justify-center"
    >
      {/* Background Video/Image with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-gta/30 via-dark-gta/70 to-dark-gta z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1538481143235-c8f91cbeaf00?w=1200&h=800&fit=crop"
          alt="GTA Map Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-gta via-transparent to-dark-gta z-5"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Gaming tagline */}
        <div className="mb-8 inline-block px-6 py-2 bg-accent-gta/10 border border-accent-gta rounded-full text-accent-gta font-bold animate-pulse">
          🎮 NO SEGUIMOS TENDENCIAS, LAS CONSTRUIMOS
        </div>

        {/* Main heading */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 ">
            ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ
          </h1>
        </div>

        {/* Subheading */}
        <p className="text-2xl md:text-3xl text-accent-gta font-bold mb-4 tracking-wide">
          MAPAS 3D PREMIUM PARA GTA ROLEPLAY
        </p>

        <p className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Desarrollo profesional de mapas y contenido 3D enfocados en Guayaquil para 
          servidores de GTA Roleplay. Vende partes del mapa, objetos personalizados 
          y soluciones completas de desarrollo.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="https://discord.gg/gombalyt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-accent-gta to-blue-600 hover:from-blue-600 hover:to-accent-gta text-white px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-2xl shadow-accent-gta/50 uppercase tracking-wider"
          >
            🎮 Unirse a Discord Ahora
          </a>
          <a
            href="#portfolio"
            className="inline-block bg-black/50 border-2 border-accent-gta hover:bg-accent-gta/20 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 uppercase tracking-wider"
          >
            Ver Productos
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
          <div className="bg-black/40 border border-accent-gta/30 p-6 rounded-lg backdrop-blur-sm hover:border-accent-gta hover:shadow-lg hover:shadow-accent-gta/30 transition-all">
            <p className="text-4xl font-black bg-gradient-to-r from-accent-gta to-purple-400 bg-clip-text text-transparent">
              15+
            </p>
            <p className="text-gray-400 text-sm mt-2 uppercase font-bold">Proyectos</p>
          </div>
          <div className="bg-black/40 border border-accent-gta/30 p-6 rounded-lg backdrop-blur-sm hover:border-accent-gta hover:shadow-lg hover:shadow-accent-gta/30 transition-all">
            <p className="text-4xl font-black bg-gradient-to-r from-accent-gta to-purple-400 bg-clip-text text-transparent">
              1000+
            </p>
            <p className="text-gray-400 text-sm mt-2 uppercase font-bold">Usuarios</p>
          </div>
          <div className="bg-black/40 border border-accent-gta/30 p-6 rounded-lg backdrop-blur-sm hover:border-accent-gta hover:shadow-lg hover:shadow-accent-gta/30 transition-all">
            <p className="text-4xl font-black bg-gradient-to-r from-accent-gta to-purple-400 bg-clip-text text-transparent">
              100%
            </p>
            <p className="text-gray-400 text-sm mt-2 uppercase font-bold">Calidad</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-accent-gta"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
