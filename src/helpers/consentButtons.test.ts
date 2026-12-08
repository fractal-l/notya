import { describe, expect, it } from "bun:test";
import { ButtonStyle } from "discord.js";

import { consentCustomId, createConsentRow, parseConsentCustomId } from "./consentButtons";

describe("consent buttons", () => {
  it("round-trips a custom id", () => {
    const customId = consentCustomId("hug", "accept", "123456789");

    expect(parseConsentCustomId(customId)).toEqual({
      "name"  : "hug",
      "action": "accept",
      "userId": "123456789",
    });
  });

  it("rejects malformed custom ids", () => {
    expect(parseConsentCustomId("hug_accept_abc")).toBeNull();
    expect(parseConsentCustomId("hug_maybe_123")).toBeNull();
    expect(parseConsentCustomId("hug_accept_123_extra")).toBeNull();
  });

  it("creates one accept and one decline button for the partner", () => {
    const components = createConsentRow("hug", "123456789").toJSON().components;

    expect(components).toHaveLength(2);
    expect(components[0]).toMatchObject({
      "custom_id": "hug_accept_123456789",
      "style"    : ButtonStyle.Success,
    });
    expect(components[1]).toMatchObject({
      "custom_id": "hug_decline_123456789",
      "style"    : ButtonStyle.Danger,
    });
  });
});
