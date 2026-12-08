import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

type ConsentAction = "accept" | "decline";

export function consentCustomId(name: string, action: ConsentAction, userId: string): string {
  return `${name}_${action}_${userId}`;
}

export function parseConsentCustomId(customId: string): { "name": string; "action": ConsentAction; "userId": string } | null {
  const match = (/^([a-z]+)_(accept|decline)_(\d+)$/).exec(customId);
  const [, name, action, userId] = match ?? [];

  if (!name || (action !== "accept" && action !== "decline") || !userId) {
    return null;
  }

  return { name, action, userId };
}

export function createConsentRow(name: string, userId: string): ActionRowBuilder<ButtonBuilder> {
  const acceptButton = new ButtonBuilder()
    .setCustomId(consentCustomId(name, "accept", userId))
    .setLabel("💖 Accept")
    .setStyle(ButtonStyle.Success);

  const declineButton = new ButtonBuilder()
    .setCustomId(consentCustomId(name, "decline", userId))
    .setLabel("🥀 Pull back")
    .setStyle(ButtonStyle.Danger);

  return new ActionRowBuilder<ButtonBuilder>().addComponents(acceptButton, declineButton);
}
