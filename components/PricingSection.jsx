'use client';

export default function PricingSection() {
  const packages = [
    {
      id: 1,
      name: 'STARTER',
      price: '$99',
      period: '/mes',
      description: 'Para iniciar tu proyecto',
      features: [
        '1 Sector Pequeño',
        '5 Objetos Personalizados',
        '1 Mes de Soporte',
        'Revisiones Ilimitadas',
      ],
      popular: false,
    },
    {
      id: 2,
      name: 'PROFESSIONAL',
      price: '$299',
      period: '/mes',
      description: 'Más contenido y funcionalidades',
      features: [
        '2 Sectores Completos',
        '20 Objetos Personalizados',
        '3 Meses de Soporte',
        'Revisiones Ilimitadas',
        'Actualizaciones Mensuales',
      ],
      popular: true,
    },
    {
      id: 3,
      name: 'ENTERPRISE',
      price: '$599',
      period: '/mes',
      description: 'Solución completa personalizada',
      features: [
        'Mapa Completo Personalizado',
        'Objetos Ilimitados',
        '6 Meses de Soporte 24/7',
        'Revisiones Ilimitadas',
        'Actualizaciones Semanales',
        'Consultoría Dedicada',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-dark-gta via-black to-dark-gta relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            PLANES Y PAQUETES
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gta to-transparent mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tu servidor y necesidades de desarrollo
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl border-2 transition-all duration-500 transform hover:-translate-y-4 ${
                pkg.popular
                  ? 'border-accent-gta bg-gradient-to-b from-accent-gta/20 to-black/60 lg:scale-110 shadow-2xl shadow-accent-gta/50'
                  : 'border-accent-gta/30 bg-gradient-to-b from-black/60 to-black/30 hover:border-accent-gta hover:shadow-2xl hover:shadow-accent-gta/30'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-accent-gta to-blue-600 text-white px-6 py-2 rounded-full text-sm font-black uppercase shadow-lg shadow-accent-gta/50">
                    ⭐ RECOMENDADO
                  </div>
                </div>
              )}

              <div className="p-8 md:p-10">
                {/* Package Name */}
                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wider">
                  {pkg.name}
                </h3>
                <p className="text-accent-gta text-sm mb-8 font-bold uppercase">
                  {pkg.description}
                </p>

                {/* Price */}
                <div className="mb-10">
                  <span className="text-6xl font-black bg-gradient-to-r from-accent-gta to-blue-600 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                  <span className="text-gray-400 text-lg">{pkg.period}</span>
                </div>

                {/* CTA Button */}
                <a
                  href="https://discord.gg/gombalyt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full block text-center py-4 rounded-lg font-black mb-10 transition-all transform hover:scale-105 uppercase tracking-wider ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-accent-gta to-blue-600 text-white shadow-lg shadow-accent-gta/50'
                      : 'bg-black/50 border-2 border-accent-gta/50 text-accent-gta hover:border-accent-gta hover:bg-accent-gta/20'
                  }`}
                >
                  Solicitar Ahora
                </a>

                {/* Features */}
                <div className="space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <svg
                        className="w-6 h-6 text-accent-gta flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-300 text-sm font-semibold">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-6 text-lg">
            ¿Necesitas un paquete personalizado según tus necesidades?
          </p>
          <a
            href="https://discord.gg/gombalyt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black/50 border-2 border-accent-gta hover:bg-accent-gta hover:text-black text-accent-gta px-10 py-4 rounded-lg font-black transition-all transform hover:scale-105 uppercase tracking-wider shadow-lg shadow-accent-gta/30"
          >
            Presupuesto Personalizado
          </a>
        </div>
      </div>
    </section>
  );
}
