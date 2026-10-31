import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import { dataManager } from "../../classes/DataManager";
import getGif, { getRelatedGif } from "../../integration";

export class HandHoldCommand extends ProtectedCommand {
  name = "handhold";
  description = "please let me feel your warm hands";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment("handhold");

    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`🫴 ${first} takes ${second} hand! 💖`)
      .setDescription(`*Warm and cute!*\n\n-# They've holded hands ${await dataManager.getCount("handhold")} times together!`);

    // just believe that using related gifs is better here
    const gifUrl = await getRelatedGif("w7RGPBLGO8rjq");
    if (gifUrl) {
      embed.setImage(gifUrl);
    }

    await interaction.reply({ embeds: [embed] });
  }
}
