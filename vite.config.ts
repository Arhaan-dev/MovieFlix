import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import type { Plugin } from "vite";

const ALLOWED = /^(discover|search|trending|movie|tv)\//;

function tmdbDevApi(apiKey: string): Plugin {
  return {
    name: "tmdb-dev-api",

    configureServer(server) {
      server.middlewares.use("/api/tmdb", async (req, res) => {
        res.setHeader("Content-Type", "application/json");

        if (!apiKey) {
          res.statusCode = 500;
          res.end(JSON.stringify({
            error: "TMDB_API_KEY is missing"
          }));
          return;
        }

        if (req.method !== "GET") {
          res.statusCode = 405;
          res.end(JSON.stringify({
            error: "Method not allowed"
          }));
          return;
        }

        const requestUrl = new URL(
          req.url ?? "/",
          "http://localhost"
        );

        const tmdbPath = (
          requestUrl.searchParams.get("path") ?? ""
        ).replace(/^\/+/, "");

        if (
          !ALLOWED.test(tmdbPath) ||
          tmdbPath.includes("..")
        ) {
          res.statusCode = 400;
          res.end(JSON.stringify({
            error: "Invalid TMDB path"
          }));
          return;
        }

        const upstreamUrl = new URL(
          `https://api.themoviedb.org/3/${tmdbPath}`
        );

        for (const [name, value] of requestUrl.searchParams) {
          if (name !== "path" && name !== "api_key") {
            upstreamUrl.searchParams.set(name, value);
          }
        }

        upstreamUrl.searchParams.set("api_key", apiKey);

        try {
          const upstream = await fetch(upstreamUrl);

          res.statusCode = upstream.status;
          res.end(await upstream.text());

        } catch {
          res.statusCode = 502;
          res.end(JSON.stringify({
            error: "TMDB request failed"
          }));

          console.error(`[tmdb] Request failed: ${tmdbPath}`);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      tailwindcss(),
      tmdbDevApi(env.TMDB_API_KEY ?? ""),
    ],

    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
