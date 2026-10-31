import { EmbedBuilder } from "@discordjs/builders";
import fillTemplate from "./templateString";

export type EmbedImage = string | (() => Promise<string>);

export default async function buildEmbed(
  title: string,
  description: string,
  couple: string[],
  count: number,
  image: EmbedImage,
): Promise<EmbedBuilder> {
  const imageUrl = typeof image === "function" ? await image() : image;

  const embed = new EmbedBuilder()
    .setColor(0x80_00_FF)
    .setTitle(fillTemplate(title, couple))
    .setDescription(fillTemplate(description, [count]));

  return imageUrl ? embed.setImage(imageUrl) : embed;
}
