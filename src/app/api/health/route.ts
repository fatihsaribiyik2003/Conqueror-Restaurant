import { NextResponse } from "next/server";
import { isFirestoreEnabled } from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      application: "Conqueror Restaurant Serverless Platform",
      environment: process.env.K_SERVICE ? "google-cloud-run" : "local-or-custom",
      cloudRunService: process.env.K_SERVICE || null,
      cloudRunRevision: process.env.K_REVISION || null,
      firestoreEnabled: isFirestoreEnabled(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
