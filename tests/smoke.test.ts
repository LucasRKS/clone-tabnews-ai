import { describe, expect, it } from "vitest";

const baseUrl = process.env.TEST_BASE_URL!;

describe("smoke test do build de produção", () => {
  it("a home retorna 200 e mostra 'Em construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Em construção");
  });

  it("um endereço que não existe retorna 404", async () => {
    const response = await fetch(`${baseUrl}/essa-pagina-nao-existe`);
    expect(response.status).toBe(404);
  });
});
