import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { middleware } from "@/middleware";
import { SESSION_COOKIE } from "@/lib/auth-shared";

function req(path: string, withSession = false): NextRequest {
  const headers: Record<string, string> = {};
  if (withSession) headers.cookie = `${SESSION_COOKIE}=test-session`;
  return new NextRequest(`http://localhost:3000${path}`, { headers });
}

describe("middleware public health exemption", () => {
  it("lets GET /api/health through without a session cookie", () => {
    const res = middleware(req("/api/health"));

    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
  });

  it("still returns 401 for /api/health/providers without a session cookie", async () => {
    const res = middleware(req("/api/health/providers"));

    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "authentication required" });
  });

  it("still returns 401 for other /api routes without a session cookie", () => {
    expect(middleware(req("/api/health-extra")).status).toBe(401);
    expect(middleware(req("/api/providers")).status).toBe(401);
  });

  it("passes /api/health/providers when a session cookie is present", () => {
    expect(middleware(req("/api/health/providers", true)).status).toBe(200);
  });
});
