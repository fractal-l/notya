import { describe, expect, it } from "bun:test";

import { type GifProvider, GifProviderRegistry, type Reaction } from "./GifProvider";

function stub(url: string): GifProvider {
  return {
    "fetch": async (_reaction: Reaction, _signal?: AbortSignal) => url,
  };
}

describe("GifProviderRegistry", () => {
  it("returns an empty string when no providers are registered", async () => {
    await expect(new GifProviderRegistry().fetch("hug")).resolves.toBe("");
  });

  it("falls back to the next provider when one fails", async () => {
    const registry = new GifProviderRegistry().register(stub(""), stub("https://example.test/hug.gif"));

    await expect(registry.fetch("hug")).resolves.toBe("https://example.test/hug.gif");
  });

  it("rotates the starting provider after a successful fetch", async () => {
    const first = stub("https://example.test/one.gif");
    const second = stub("https://example.test/two.gif");
    const registry = new GifProviderRegistry().register(first, second);

    expect(await registry.fetch("hug")).toBe("https://example.test/one.gif");
    expect(await registry.fetch("hug")).toBe("https://example.test/two.gif");
  });

  it("skips providers when the signal is already aborted", async () => {
    const controller = new AbortController();

    controller.abort();

    const registry = new GifProviderRegistry().register(stub("https://example.test/hug.gif"));

    await expect(registry.fetch("hug", controller.signal)).resolves.toBe("");
  });
});
