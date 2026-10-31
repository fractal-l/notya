import { Command } from "@sapphire/framework";
import getNames from "../helpers/getNames";
import { dataManager } from "./DataManager";
import ProtectedCommand from "./ProtectedCommand";
import buildEmbed from "../helpers/buildEmbed";

export default abstract class ForceCommand extends ProtectedCommand {
  abstract embedTitle: string;
  abstract embedDescription: string;
  abstract embedImage: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment(this.name);

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);
    const embed = buildEmbed(this.embedTitle, this.embedDescription, couple, count, this.embedImage);

    await interaction.reply({ embeds: [embed] });
  }
}
