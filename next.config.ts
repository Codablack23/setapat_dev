// next.config.js
module.exports = { 
    crossOrigin: "anonymous",
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'setapat-cdn.vercel.app',
        port: '',
        pathname: '/**',
        search: '',
      },
    ],
  },
}