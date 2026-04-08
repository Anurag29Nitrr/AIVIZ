import type { FastifyInstance } from "fastify";
import { demoProjects, qualityBreakdown, uploadQueue } from "@aiviz/shared";

type IngestPayload = {
  projectName?: string;
  sourceType?: "github" | "zip" | "files";
  repositoryUrl?: string;
  branch?: string;
};

export async function registerAnalysisRoutes(app: FastifyInstance) {
  app.post("/api/v1/analysis/ingest", async (request, reply) => {
    const body = (request.body ?? {}) as IngestPayload;

    if (!body.projectName || !body.sourceType) {
      return reply.code(400).send({
        message: "projectName and sourceType are required"
      });
    }

    return reply.code(202).send({
      jobId: `job_${Date.now()}`,
      status: "queued",
      nextStage: "manifest-build",
      payload: body
    });
  });

  app.get("/api/v1/analysis/:projectId/summary", async (request, reply) => {
    const { projectId } = request.params as { projectId: string };
    const project = demoProjects.find((item) => item.id === projectId);

    if (!project) {
      return reply.code(404).send({
        message: "Analysis summary not found"
      });
    }

    return {
      project,
      qualityBreakdown,
      uploadQueue,
      generatedSummary:
        "This repository shows strong separation of concerns, healthy TypeScript usage, and reasonable structure, but would benefit from tighter test discipline and security automation."
    };
  });
}

