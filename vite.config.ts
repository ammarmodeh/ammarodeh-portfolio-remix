import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    remix({
      ssr: false,
      future: {
        v3_fetcherPersist: true,
        v3_lazyRouteDiscovery: true,
        v3_relativeSplatPath: true,
        v3_singleFetch: true,
        v3_throwAbortReason: true,
      },
    }),
    tsconfigPaths(),
  ],
  resolve: {
    alias: {
      "lottie-web": "lottie-web/build/player/esm/lottie_light.min.js",
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      target: "esnext",
    },
  },
  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("three-globe") ||
              id.includes("three-conic-polygon-geometry") ||
              id.includes("three-geojson-geometry") ||
              id.includes("three-fatline")
            ) {
              return "three-globe";
            }
            if (
              id.includes("/three/") ||
              id.includes("\\three\\") ||
              id.includes("@react-three") ||
              id.includes("three-stdlib") ||
              id.includes("three-mesh-bvh")
            ) {
              return "three-vendor";
            }
            if (id.includes("framer-motion") || id.includes("node_modules/motion")) {
              return "motion-vendor";
            }
            if (id.includes("@tsparticles")) {
              return "particles-vendor";
            }
            if (id.includes("lottie")) {
              return "lottie-vendor";
            }
            if (id.includes("react-icons") || id.includes("lucide-react") || id.includes("@tabler/icons-react")) {
              return "icons-vendor";
            }
          }
        },
      },
    },
  },
  ssr: {
    noExternal: ["three", "three-globe", "three-conic-polygon-geometry", "three-geojson-geometry", "three-fatline"],
  },
});
