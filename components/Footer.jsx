'use client';

import Link from 'next/link';
import socialMediaData from '@/data/socialMedia.json';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-2 border-accent-gta/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black bg-gradient-to-r from-accent-gta to-purple-400 bg-clip-text text-transparent mb-4 uppercase tracking-wider">
              {socialMediaData.brand.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {socialMediaData.brand.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-6 uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#hero"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="#portfolio"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  href="#pricing"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Paquetes
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-black text-white mb-6 uppercase tracking-wider">
              Redes Sociales
            </h4>
            <ul className="space-y-3 text-sm">
              {socialMediaData.socialMedia.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white mb-6 uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={socialMediaData.discord.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Servidor Discord
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${socialMediaData.contact.email}`}
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={socialMediaData.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-gta transition-colors font-bold"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-gta/30 pt-8">
          {/* Copyright */}
          <div className="text-center text-gray-500 text-sm">
            <p>
              &copy; {currentYear} {socialMediaData.brand.name}. Todos los
              derechos reservados. | Desarrollo profesional de mapas 3D para
              GTA Roleplay.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
