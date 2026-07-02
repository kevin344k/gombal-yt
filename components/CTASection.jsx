'use client';

import Image from 'next/image';
import socialMediaData from '@/data/socialMedia.json';

export default function CTASection() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-r from-black via-accent-gta/10 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-gta/50 to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Main CTA */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            ¡ÚNETE A LA COMUNIDAD!
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-accent-gta to-transparent mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
            Conéctate con desarrolladores profesionales, obtén acceso exclusivo 
            a nuevos proyectos y sé parte de la mejor comunidad de GTA Roleplay.
          </p>

          {/* Discord Button */}
          <a
            href={socialMediaData.discord.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-accent-gta to-blue-600 hover:from-blue-600 hover:to-accent-gta text-white px-12 py-5 rounded-xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-accent-gta/50 uppercase tracking-widest mb-16"
          >
            🎮 Ir a Discord Ahora
          </a>
        </div>

        {/* Social Media */}
        <div className="bg-black/40 border-2 border-accent-gta/30 p-8 rounded-xl backdrop-blur-sm">
          <p className="text-gray-400 mb-8 font-bold uppercase tracking-wider">
            Síguenos en nuestras redes sociales
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            {socialMediaData.socialMedia.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center w-16 h-16 rounded-lg border-2 border-gray-600 hover:border-current transition-all hover:scale-110 bg-black/50 hover:bg-accent-gta/20"
                style={{
                  color: social.color,
                }}
                title={social.name}
              >
                {social.icon && social.icon.endsWith('.svg') ? (
                  <img
                    src={`/images/${social.icon}`}
                    alt={social.name}
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <span className="text-2xl font-bold">
                    {getSocialIcon(social.name)}
                  </span>
                )}
                <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-gray-900 px-3 py-1 rounded text-xs text-white font-bold">
                  {social.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function getSocialIcon(name) {
  const icons = {
    YouTube: '▶️',
    Instagram: '📷',
    TikTok: '🎵',
    Twitter: '𝕏',
    Spotify: '🎵',
    Steam: '🎮',
  };
  return icons[name] || '🔗';
}
