import { Command } from "@sapphire/framework";
import { ButtonInteraction } from "discord.js";
import getEnvArray from "./getEnvArray";

export function getPartnerId(interaction: { user: { id: string } }): string {
  return getEnvArray("COUPLE").find((id) => id !== interaction.user.id) as string;
}

export default async function getNames(interaction: Command.ChatInputCommandInteraction | ButtonInteraction) {
  const secondUser = await interaction.client.users.fetch(getPartnerId(interaction));

  const firstUserName = interaction.user.displayName;
  const secondUserName = secondUser.displayName;

  return [firstUserName, secondUserName];
}
