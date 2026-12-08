import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import getEnvironmentArray from "./getEnvArray";

const original = process.env.COUPLE;

beforeEach(() => {
  delete process.env.COUPLE;
});

afterEach(() => {
  if (original === undefined) {
    delete process.env.COUPLE;
  } else {
    process.env.COUPLE = original;
  }
});

describe("getEnvArray", () => {
  it("returns an empty array when the variable is missing", () => {
    expect(getEnvironmentArray("COUPLE")).toEqual([]);
  });

  it("trims entries and drops empty ones", () => {
    process.env.COUPLE = " 111 , 222 , ";
    expect(getEnvironmentArray("COUPLE")).toEqual(["111", "222"]);
  });
});
