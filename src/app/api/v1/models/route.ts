import { NextResponse } from "next/server";
import { MODEL_PRICING } from "@/lib/pricing";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  try {
    const models = Object.entries(MODEL_PRICING).map(([id, pricing]) => ({
      id,
      object: "model",
      created: 1700000000,
      owned_by: pricing.provider,
    }));

    return NextResponse.json(
      {
        object: "list",
        data: models,
      },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    console.error("[AnyAgent] /models error:", err);
    return NextResponse.json(
      { error: { message: "Internal server error", type: "server_error" } },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
