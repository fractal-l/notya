import { Command } from "@sapphire/framework";

import buildEmbed from "../helpers/buildEmbed";
import getNames from "../helpers/getNames";
import { dataManager } from "./DataManager";
import { gifProvider } from "./GifProvider";
import ProtectedCommand from "./ProtectedCommand";

export default abstract class ForceCommand extends ProtectedCommand {
  abstract embedTitle: string;
  abstract embedDescription: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const gifUrl = await gifProvider.fetch(this.name);

    await dataManager.increment(this.name);

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);
    const embed = await buildEmbed(this.embedTitle, this.embedDescription, couple, count, gifUrl);

    await interaction.reply({ "embeds": [embed] });
  }
}
