import { ApplicationCommandRegistry, Command } from "@sapphire/framework";
import { ApplicationIntegrationType, InteractionContextType } from "discord.js";
import { createConsentRow } from "../helpers/consentButtons";
import buildEmbed, { type EmbedImage } from "../helpers/buildEmbed";
import getNames, { getPartnerId } from "../helpers/getNames";
import { ConsentCommand } from "./ConsentCommand";
import { dataManager } from "./DataManager";
import { gifProvider, type Reaction } from "./GifProvider";

export default abstract class DynamicCommand extends ConsentCommand {
  abstract override name: string;

  embedImage: EmbedImage = (): Promise<string> => gifProvider.fetch(this.name as Reaction);
  embedForceTitle?: string;
  embedForceDescription?: string;

  override registerApplicationCommands(registry: ApplicationCommandRegistry): void {
    registry.registerChatInputCommand((builder) =>
      builder
        .setName(this.name)
        .setDescription(this.description)
        .setContexts(InteractionContextType.Guild, InteractionContextType.PrivateChannel, InteractionContextType.BotDM)
        .setIntegrationTypes(ApplicationIntegrationType.UserInstall)
        .addBooleanOption((option) =>
          option
            .setName("force")
            .setDescription("act without asking for consent (default: false)")
            .setRequired(false),
        ),
    );
  }

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment(this.name);

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);

    if (interaction.options.getBoolean("force")) {
      const embed = await buildEmbed(
        this.embedForceTitle ?? this.embedTitle,
        this.embedForceDescription ?? this.embedDescription,
        couple,
        count,
        this.embedImage,
      );

      await interaction.reply({ embeds: [embed] });
      return;
    }

    const embed = await buildEmbed(this.embedTitle, this.embedDescription, couple, count, this.embedImage);

    const row = createConsentRow(this.name, getPartnerId(interaction));

    await interaction.reply({ embeds: [embed], components: [row] });
  }
}
