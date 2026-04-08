import type { FastifyInstance } from "fastify";
import { demoProjects } from "@aiviz/shared";

export async function registerProjectRoutes(app: FastifyInstance) {
  app.get("/api/v1/projects", async () => ({
    items: demoProjects,
    total: demoProjects.length
  }));

  app.get("/api/v1/projects/:projectId", async (request, reply) => {
    const { projectId } = request.params as { projectId: string };
    const project = demoProjects.find((item) => item.id === projectId);

    if (!project) {
      return reply.code(404).send({
        message: "Project not found"
      });
    }

    return project;
  });
}

