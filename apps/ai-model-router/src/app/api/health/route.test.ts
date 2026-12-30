import { describe, expect, it, vi } from "vitest";

import packageJson from "../../../../package.json";

const requireAuth = vi.fn(async () => null);

vi.mock("@/lib/auth", () => ({
  requireAuth: () => requireAuth(),
}));

const route = await import("@/app/api/health/route");

describe("GET /api/health (public liveness)", () => {
  it("returns 200 JSON with exactly status, service and version", async () => {
    const res = route.GET();

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("application/json");
    const body = (await res.json()) as Record<string, unknown>;
    expect(Object.keys(body).sort()).toEqual(["service", "status", "version"]);
    expect(body.status).toBe("ok");
    expect(body.service).toBe("ai-model-router-test");
    expect(body.version).toBe(packageJson.version);
  });

  it("sends Cache-Control: no-store", () => {
    const res = route.GET();

    expect(res.headers.get("cache-control")).toBe("no-store");
  });

  it("does not call requireAuth", () => {
    requireAuth.mockClear();

    route.GET();

    expect(requireAuth).not.toHaveBeenCalled();
  });
});
