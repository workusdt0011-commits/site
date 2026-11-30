/** @type {import('next').NextConfig} */
export default {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "products.shureweb.eu" },
      { protocol: "https", hostname: "flagcdn.com" },
      { protocol: "https", hostname: "yt3.ggpht.com" }
    ]
  }
};
