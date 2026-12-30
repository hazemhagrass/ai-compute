import packageJson from "../../package.json";

export type ServiceEnv = "prod" | "dev" | "test";

export interface ServiceInfo {
  status: "ok";
  service: string;
  version: string;
}

/**
 * Maps NODE_ENV to the environment label used in the public health payload.
 * production -> prod, test -> test, development -> dev. Any other value
 * (including unset) falls back to dev so the label never claims production
 * by accident.
 */
export function serviceEnv(nodeEnv: string | undefined): ServiceEnv {
  if (nodeEnv === "production") return "prod";
  if (nodeEnv === "test") return "test";
  return "dev";
}

/** Public liveness payload. Carries no secrets, hostnames, DB state or commit. */
export function getServiceInfo(nodeEnv: string | undefined = process.env.NODE_ENV): ServiceInfo {
  return {
    status: "ok",
    service: `ai-model-router-${serviceEnv(nodeEnv)}`,
    version: packageJson.version,
  };
}
