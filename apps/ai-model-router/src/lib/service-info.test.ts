import { describe, expect, it } from "vitest";

import packageJson from "../../package.json";
import { getServiceInfo, serviceEnv } from "@/lib/service-info";

describe("serviceEnv", () => {
  it("maps NODE_ENV to prod, test or dev", () => {
    expect(serviceEnv("production")).toBe("prod");
    expect(serviceEnv("test")).toBe("test");
    expect(serviceEnv("development")).toBe("dev");
  });

  it("falls back to dev for unset or unknown values", () => {
    expect(serviceEnv(undefined)).toBe("dev");
    expect(serviceEnv("staging")).toBe("dev");
  });
});

describe("getServiceInfo", () => {
  it("builds the service label from NODE_ENV and reads version from package.json", () => {
    expect(getServiceInfo("production")).toEqual({
      status: "ok",
      service: "ai-model-router-prod",
      version: packageJson.version,
    });
    expect(getServiceInfo("development").service).toBe("ai-model-router-dev");
  });
});
