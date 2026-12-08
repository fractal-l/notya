import { EmbedBuilder } from "@discordjs/builders";

import fillTemplate from "./templateString";

export default async function buildEmbed(
  title: string,
  description: string,
  couple: string[],
  count: number,
  image: string,
): Promise<EmbedBuilder> {
  const embed = new EmbedBuilder()
    .setColor(0x80_00_FF)
    .setTitle(fillTemplate(title, couple))
    .setDescription(fillTemplate(description, [count]));

  return image ? embed.setImage(image) : embed;
}
