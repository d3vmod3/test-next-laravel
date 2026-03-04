import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // async redirects() {
  //   return [
  //     {
  //       source: "/",
  //       destination: "/about",
  //       permanent: true, // Permanent redirect
  //     },
  //   ];
  // },
  reactCompiler: true,
};

export default nextConfig;
