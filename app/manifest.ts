import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Setapat',
    short_name: 'Setapat',
    description: 'Setapat Progressive Web app',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffcc00',
    icons: [
      {
        src: '/public/images/logo-symbol.svg',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/public/images/logo-symbol.svg',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}