import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import { dataManager } from "../../classes/DataManager";
import getGif from "../../integration";

export class HugCommand extends ProtectedCommand {
  name = "hug";
  description = "please hug me hug me hug me";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment("hug");

    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`🫂 ${first} hugs ${second}! 💖`)
      .setDescription(`*So comfy...*\n\n-# They've shared ${await dataManager.getCount("hug")} hugs together!`);

    const gifUrl = await getGif("anime kissing");
    if (gifUrl) {
      embed.setImage(gifUrl);
    }

    await interaction.reply({ embeds: [embed] });
  }
}
