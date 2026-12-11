import { describe, expect, it } from "vitest";
import { health } from "../../src/shared/health";

describe("health", () => {
  it("devuelve status 'ok'", () => {
    expect(health().status).toBe("ok");
  });

  it("devuelve un timestamp ISO válido", () => {
    const { timestamp } = health();
    expect(new Date(timestamp).toISOString()).toBe(timestamp);
  });

  it("usa la fecha inyectada para el timestamp", () => {
    const fixed = new Date("2026-01-01T00:00:00.000Z");
    expect(health(fixed)).toEqual({
      status: "ok",
      timestamp: "2026-01-01T00:00:00.000Z",
    });
  });
});
