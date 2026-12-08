import { describe, expect, it } from "bun:test";

import fillTemplate from "./templateString";

describe("fillTemplate", () => {
  it("fills placeholders in order", () => {
    expect(fillTemplate("{} asks {} for a hug", ["A", "B"])).toBe("A asks B for a hug");
  });

  it("converts numeric values", () => {
    expect(fillTemplate("Count: {}", [3])).toBe("Count: 3");
  });

  it("throws instead of silently dropping missing values", () => {
    expect(() => fillTemplate("{} and {}", ["A"])).toThrow("Not enough values for template");
  });

  it("ignores extra values", () => {
    expect(fillTemplate("{} hugs", ["A", "unused"])).toBe("A hugs");
  });
});
