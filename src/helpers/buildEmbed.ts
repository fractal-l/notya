import { EmbedBuilder } from "@discordjs/builders";
import fillTemplate from "./templateString";

export default function buildEmbed(title: string, description: string, couple: string[], count: number, imageUrl: string) {
  return new EmbedBuilder()
    .setColor(0x8000ff)
    .setTitle(fillTemplate(title, couple))
    .setDescription(fillTemplate(description, [count]))
    .setImage(imageUrl);
}
