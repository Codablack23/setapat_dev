/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        remotePatterns:[{
            protocol:"https",
            hostname:"setapat-cdn.vercel.app",
            pathname:"/**"
        }],
    }
}

module.exports = nextConfig
