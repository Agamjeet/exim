/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "bluemargglobal.com" }],
        destination: "https://bluemargshipping.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bluemargglobal.com" }],
        destination: "https://bluemargshipping.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
