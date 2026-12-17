import { NextResponse } from "next/server";
import { getRestaurantMenuPayload } from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = await getRestaurantMenuPayload();

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
    },
  });
}
