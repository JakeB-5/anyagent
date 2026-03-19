import { NextResponse } from "next/server";
import {
  getDashboardStats,
  getCostByDay,
  getAgentCosts,
  getRecentRequests,
  getModelUsage,
} from "@/lib/mock-data";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: Request) {
  try {
    // MVP auth: require any Bearer token for dashboard access
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: { message: "Unauthorized", type: "auth_error" } },
        { status: 401, headers: CORS_HEADERS }
      );
    }

    const stats = getDashboardStats();
    const costByDay = getCostByDay();
    const agentCosts = getAgentCosts();
    const recentRequests = getRecentRequests();
    const modelUsage = getModelUsage();

    return NextResponse.json(
      { stats, costByDay, agentCosts, recentRequests, modelUsage },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    console.error("[AnyAgent] /dashboard/stats error:", err);
    return NextResponse.json(
      { error: { message: "Internal server error", type: "server_error" } },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
