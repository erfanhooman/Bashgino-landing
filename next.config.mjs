/** @type {import('next').NextConfig} */
const nextConfig = {
  // The landing has no server logic: it ships as plain files that any static
  // host (or the nginx image in ./Dockerfile) can serve. Never add API routes
  // or dynamic rendering here — the app is the only thing that talks to the API.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
