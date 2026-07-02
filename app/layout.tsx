import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ - Mapas 3D para GTA Roleplay',
  description:
    'Desarrollo profesional de mapas 3D para servidores GTA Roleplay. Soluciones personalizadas enfocadas en Guayaquil.',
  keywords:
    'GTA, Roleplay, Mapas 3D, Desarrollo, Guayaquil, Servidor, GTA5',
  openGraph: {
    title: 'ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ - Mapas 3D para GTA Roleplay',
    description:
      'Desarrollo profesional de mapas 3D para servidores GTA Roleplay',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
