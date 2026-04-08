import cors from "@fastify/cors";
import Fastify from "fastify";
import { registerAnalysisRoutes } from "./modules/analysis/routes.js";
import { registerAuthRoutes } from "./modules/auth/routes.js";
import { registerProjectRoutes } from "./modules/projects/routes.js";

export async function buildServer() {
  const app = Fastify({
    logger: true
  });

  await app.register(cors, {
    origin: true
  });

  app.get("/health", async () => ({
    status: "ok",
    service: "aiviz-api"
  }));

  await registerAuthRoutes(app);
  await registerProjectRoutes(app);
  await registerAnalysisRoutes(app);

  return app;
}

