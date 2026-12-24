// /hola/ es la página del código QR del mostrador: el cartel impreso apunta ahí. Si se borra o se rompe un
// enlace, el cartel queda inservible, así que esto corta la publicación.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITIO } from "@/config/sitio";

describe("página del QR del mostrador (/hola/)", () => {
  const html = readFileSync("public/hola/index.html", "utf8");
  const enlaces = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);

  it("tiene los dos botones: dejar la opinión en Google e ir a la web", () => {
    expect(enlaces).toEqual([SITIO.dejarOpinionUrl, "/"]);
  });
  it("no aparece en los buscadores y usa el mismo contador de visitas que la web", () => {
    expect(html).toMatch(/<meta name="robots" content="noindex/);
    expect(html).toContain(SITIO.contadorVisitas.token);
    expect(html).toContain(SITIO.contadorVisitas.dominio);
  });
});
