import { Command } from "@sapphire/framework";
import buildEmbed from "../helpers/buildEmbed";
import { gifProvider, GifProviderRegistry, type Reaction } from "./GifProvider";
import ProtectedCommand from "./ProtectedCommand";

export default abstract class ReactionCommand extends ProtectedCommand {
  abstract override name: Reaction;
  abstract embedTitle: string;
  abstract embedDescription: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const gifProvider = new GifProviderRegistry();
    const gifUrl = await gifProvider.fetch(this.name);

    const embed = await buildEmbed(this.embedTitle, this.embedDescription, [interaction.user.displayName], 0, gifUrl);

    await interaction.reply({ embeds: [embed] });
  }
}
