export interface HealthStatus {
  status: "ok";
  timestamp: string;
}

export function health(now: Date = new Date()): HealthStatus {
  return {
    status: "ok",
    timestamp: now.toISOString(),
  };
}
