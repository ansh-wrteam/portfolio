/** @type {import('next').NextConfig} */
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow (e.g. "/portfolio").
// Leave it unset for local dev or a root-domain host.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
    output: 'export',  // Enables static export for your project
    trailingSlash: true,
    basePath,
    images: {
        unoptimized: true,  // Disable image optimization for static export
    },
};

export default nextConfig;
