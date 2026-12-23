/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'cdn.jsdelivr.net',
            },
            {
                protocol: 'https',
                hostname: 'cdn.tailwindcss.com',
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/blog/:path*',
                destination: '/blogs/:path*',
                permanent: true,
            },
            // Addresses that older articles linked to but that never existed.
            { source: '/vision-2050', destination: '/projects/vision-2050', permanent: true },
            { source: '/projects/vision-2030', destination: '/projects/vision-2050', permanent: true },
            { source: '/mostadam-rating-system-guide', destination: '/blogs/mostadam-rating-system-guide', permanent: true },
            { source: '/blogs/leed-saudi-arabia-guide', destination: '/blogs/leed-certification-saudi-arabia-complete-guide', permanent: true },
        ];
    },
};

export default nextConfig;
