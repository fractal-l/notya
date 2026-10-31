import { Command, ApplicationCommandRegistry } from "@sapphire/framework";
import { InteractionContextType, ApplicationIntegrationType, SlashCommandBuilder } from "discord.js";

export default abstract class ProtectedCommand extends Command {
  abstract override name: string;
  abstract override description: string;

  public constructor(context: Command.LoaderContext, options: Command.Options) {
    super(context, { ...options });
  }

  public override registerApplicationCommands(registry: ApplicationCommandRegistry) {
    registry.registerChatInputCommand((builder) => {
      return builder
        .setName(this.name)
        .setDescription(this.description)
        .setContexts(InteractionContextType.Guild, InteractionContextType.PrivateChannel, InteractionContextType.BotDM)
        .setIntegrationTypes(ApplicationIntegrationType.UserInstall);
    });
  }

  public override async chatInputRun(interaction: Command.ChatInputCommandInteraction) {
    if (!process.env.COUPLE?.includes(interaction.user.id)) {
      interaction.reply("please kill yourself idiot above");
      return;
    }

    await this.onRun(interaction);
  }
  public abstract onRun(interaction: Command.ChatInputCommandInteraction): Promise<void>;
}
