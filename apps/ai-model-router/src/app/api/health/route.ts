import { NextResponse } from "next/server";

import { getServiceInfo } from "@/lib/service-info";

// Public liveness probe. Auth is exempted for this exact path in src/middleware.ts.
// The detailed, authenticated provider report lives at /api/health/providers.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(getServiceInfo(), {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
