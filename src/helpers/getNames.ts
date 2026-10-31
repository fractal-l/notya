import { Command } from "@sapphire/framework";
import getEnvArray from "./getEnvArray";
import { ButtonInteraction } from "discord.js";

export default async function getNames(interaction: Command.ChatInputCommandInteraction | ButtonInteraction) {
  const couple = getEnvArray("COUPLE");

  const secondUserId = couple.find((id) => id !== interaction.user.id) as string;
  const secondUser = await interaction.client.users.fetch(secondUserId);

  const firstUserName = interaction.user.displayName;
  const secondUserName = secondUser.displayName;

  return [firstUserName, secondUserName] as const;
}
