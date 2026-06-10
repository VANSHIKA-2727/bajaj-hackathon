import { processGraph } from "@/lib/graphProcessor";
import type { GraphRequest } from "@/types/graph";
import { Router } from "express";

export const graphRouter = Router();

graphRouter.post("/graph", (req, res) => {
  try {
    const body = req.body as GraphRequest;

    if (!body || !Array.isArray(body.edges)) {
      res.status(400).json({
        error: "Invalid request. 'edges' must be an array of strings.",
      });
      return;
    }

    if (body.edges.length > 100) {
      res.status(400).json({
        error: "Too many edges. Maximum 100 edges allowed.",
      });
      return;
    }

    const result = processGraph(body.edges);
    res.json(result);
  } catch (error) {
    console.error("Graph processing error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});
