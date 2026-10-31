import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import { dataManager } from "../../classes/DataManager";

export class KissCommand extends ProtectedCommand {
  name = "rape";
  description = "b-but im not ready..";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment("rape");

    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`🍇 ${first} rapes ${second}! 🍇`)
      .setDescription(`*N-no!! D-dont do that!! I'm not ready!*\n\n-# Rape counter: ${await dataManager.getCount("rape")}`);

    embed.setImage(
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2F3oEjHWZnBkaEYTbl4s%2Fgiphy.gif&f=1&nofb=1&ipt=4c708201c8a8cb128e90e0cc4c6e61e4df86824610ee6d06b0cf659f2924dc62&ipo=images",
    );

    await interaction.reply({ embeds: [embed] });
  }
}
