import { describe, expect, it } from "vitest";

const baseUrl = process.env.TEST_BASE_URL!;

describe("GET /api/v1/status", () => {
  it("retorna 200 com data, versão e conexões do banco real", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at);
    expect(updatedAt.toISOString()).toBe(body.updated_at);
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

    const database = body.dependencies.database;
    expect(database.version).toMatch(/^19\./);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});
