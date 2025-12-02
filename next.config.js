/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        remotePatterns:[{
            protocol:"https",
            hostname:"setapat-cdn.vercel.app",
            pathname:"/**"
        },
        {
            protocol:"https",
            hostname:"server.setapat.com",
            pathname:"/**"
        }],
    }
}

module.exports = nextConfig
