/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    // The PayMe download page moved to the dedicated PayMe site. Old links get a permanent redirect.
    // Deploy this only after https://get.protopulsetechnologies.co.ke/download is live.
    return [
      {
        source: "/get-payme.html",
        destination: "https://get.protopulsetechnologies.co.ke/download",
        statusCode: 301,
      },
      {
        source: "/get-payme",
        destination: "https://get.protopulsetechnologies.co.ke/download",
        statusCode: 301,
      },
    ];
  },
};
export default nextConfig;
