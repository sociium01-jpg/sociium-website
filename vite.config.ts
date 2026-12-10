import dns from "node:dns";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { buildMergedYouTubePayload } from "./src/utils/youtubeFeedParser.ts";

dns.setDefaultResultOrder("ipv4first");

function youtubeLatestApiPlugin(): Plugin {
  const handleReq = async (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void
  ) => {
    if (!req.url?.startsWith("/api/youtube-latest")) {
      next();
      return;
    }
    try {
      const payload = await buildMergedYouTubePayload();
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300");
      res.end(JSON.stringify(payload));
    } catch {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "Feed sync unavailable" }));
    }
  };

  return {
    name: "sociium-youtube-feed-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void handleReq(req, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void handleReq(req, res, next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), youtubeLatestApiPlugin()],
});
