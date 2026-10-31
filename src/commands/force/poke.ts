import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import { dataManager } from "../../classes/DataManager";
import getGif from "../../integration";

export class PokeCommand extends ProtectedCommand {
  name = "poke";
  description = "*pokes you* hey!!!";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment("poke");

    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`👆 ${first} pokes ${second}! 💖`)
      .setDescription(`*Hey, give me attention!*\n\n-# They've shared ${await dataManager.getCount("poke")} pokes together!`);

    // just believe that using fixated gif is better here
    embed.setImage(
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHd5dXQ5bnIxeXExNmJtdGQ0Z2F2YjI2bTBjcnE1MG91Ym85ZjhnNyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/DSzhk81pkwTrW/giphy.gif",
    );

    await interaction.reply({ embeds: [embed] });
  }
}
