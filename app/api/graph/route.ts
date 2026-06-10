import { CORS_HEADERS, corsResponse } from "@/lib/cors";
import { processGraph } from "@/lib/graphProcessor";
import type { GraphRequest } from "@/types/graph";
import { NextRequest } from "next/server";

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: NextRequest) {
  try {
    let body: GraphRequest;

    try {
      body = await request.json();
    } catch {
      return corsResponse(
        { error: "Invalid JSON body. Expected { edges: string[] }" },
        400
      );
    }

    if (!body || !Array.isArray(body.edges)) {
      return corsResponse(
        { error: "Invalid request. 'edges' must be an array of strings." },
        400
      );
    }

    if (body.edges.length > 100) {
      return corsResponse(
        { error: "Too many edges. Maximum 100 edges allowed." },
        400
      );
    }

    const result = processGraph(body.edges);
    return corsResponse(result);
  } catch (error) {
    console.error("Graph processing error:", error);
    return corsResponse({ error: "Internal server error" }, 500);
  }
}
