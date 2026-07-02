'use client';

export default function PortfolioSection() {
  const projects = [
    {
      id: 1,
      title: 'Centro Comercial Guayaquil',
      description: 'Centro comercial realista con 50+ tiendas y negocios',
      price: '$150',
      image:
        'https://images.unsplash.com/photo-1555636222-cae831c3f36d?w=500&h=400&fit=crop',
      tags: ['Comercial', 'Grande', 'Detallado'],
    },
    {
      id: 2,
      title: 'Sector Residencial Premium',
      description: 'Área residencial con casas, departamentos y amenidades',
      price: '$120',
      image:
        'https://images.unsplash.com/photo-1545324418-cc1a9a6ffa4f?w=500&h=400&fit=crop',
      tags: ['Residencial', 'Moderno', 'Completo'],
    },
    {
      id: 3,
      title: 'Puerto de Guayaquil',
      description: 'Puerto industrial con almacenes, muelles y negocios',
      price: '$180',
      image:
        'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=500&h=400&fit=crop',
      tags: ['Industrial', 'Puerto', 'Trabajo'],
    },
    {
      id: 4,
      title: 'Parque Metropolitano',
      description: 'Parque con áreas de recreo, restaurantes y servicios',
      price: '$95',
      image:
        'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=400&fit=crop',
      tags: ['Parque', 'Ocio', 'Familia'],
    },
    {
      id: 5,
      title: 'Zona Universitaria',
      description: 'Campus universitario con edificios y áreas de estudio',
      price: '$140',
      image:
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&h=400&fit=crop',
      tags: ['Educación', 'Campus', 'Académico'],
    },
    {
      id: 6,
      title: 'Hospital Regional',
      description: 'Complejo hospitalario con múltiples departamentos',
      price: '$200',
      image:
        'https://images.unsplash.com/photo-1576091160550-112569c2920a?w=500&h=400&fit=crop',
      tags: ['Salud', 'Público', 'Grande'],
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-dark-gta relative">
      {/* Background grid effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-gta/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            NUESTRO CATÁLOGO
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gta to-transparent mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Proyectos destacados y listos para tu servidor. Todos optimizados y probados.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-b from-black/60 to-black/30 rounded-xl overflow-hidden border-2 border-accent-gta/30 hover:border-accent-gta transition-all duration-500 hover:shadow-2xl hover:shadow-accent-gta/40 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-dark-gta">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent group-hover:via-accent-gta/20"></div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-accent-gta to-blue-600 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg shadow-accent-gta/50">
                  {project.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-gta transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs bg-accent-gta/20 border border-accent-gta/40 text-accent-gta rounded-full font-bold uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <a
                  href="https://discord.gg/gombalyt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-block text-center bg-gradient-to-r from-accent-gta/80 to-blue-600/80 hover:from-accent-gta hover:to-blue-600 text-white py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-lg shadow-accent-gta/30 uppercase"
                >
                  Más Información
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
