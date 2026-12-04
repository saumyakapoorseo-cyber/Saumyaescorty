/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/blog/neighbourhood-guide.html",
        destination: "/blog/location-guide.html",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
