import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import { dataManager } from "../../classes/DataManager";
import getGif from "../../integration";

export class KissCommand extends ProtectedCommand {
  name = "kiss";
  description = "love you";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment("kiss");

    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`💖 ${first} kisses ${second}! 💖`)
      .setDescription(`*So cute!*\n\n-# They've shared ${await dataManager.getCount("kiss")} kisses together!`);

    const gifUrl = await getGif("anime kissing");
    if (gifUrl) {
      embed.setImage(gifUrl);
    }

    await interaction.reply({ embeds: [embed] });
  }
}
