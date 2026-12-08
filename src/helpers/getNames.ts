import { Command } from "@sapphire/framework";
import { ButtonInteraction } from "discord.js";

import getEnvironmentArray from "./getEnvArray";

export function getPartnerId(interaction: { "user": { "id": string } }): string {
  const partnerId = getEnvironmentArray("COUPLE").find(id => id !== interaction.user.id);

  if (!partnerId) {
    throw new Error("COUPLE must contain two different user IDs");
  }

  return partnerId;
}

export default async function getNames(
  interaction: Command.ChatInputCommandInteraction | ButtonInteraction,
): Promise<string[]> {
  const secondUser = await interaction.client.users.fetch(getPartnerId(interaction));

  return [interaction.user.displayName, secondUser.displayName];
}
