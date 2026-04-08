import type { FastifyInstance } from "fastify";
import { demoProfile } from "@aiviz/shared";

export async function registerAuthRoutes(app: FastifyInstance) {
  app.get("/api/v1/auth/session", async () => ({
    authenticated: true,
    provider: "github",
    user: demoProfile
  }));
}

