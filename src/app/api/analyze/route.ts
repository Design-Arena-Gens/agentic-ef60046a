import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { fetchOrders, buildInsights } from "@/lib/digistore";
import { craftAgentResponse } from "@/lib/agent";

const payloadSchema = z.object({
  apiKey: z.string().min(10, "API key is required."),
  vendor: z.string().optional(),
  days: z.number().min(1).max(90).default(30)
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const payload = payloadSchema.parse({
      ...json,
      days: Number(json.days ?? 30)
    });

    const { orders, usingSampleData } = await fetchOrders(payload);
    const insights = buildInsights(orders, payload.days, usingSampleData);
    const agent = craftAgentResponse(insights);

    return NextResponse.json({
      insights,
      agent,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Failed to analyze Digistore24 data", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }

    return NextResponse.json(
      {
        error: "Unable to analyze Digistore24 data. Double-check your API key or try again later."
      },
      { status: 500 }
    );
  }
}
