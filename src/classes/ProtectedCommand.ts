import { ApplicationCommandRegistry, Command } from "@sapphire/framework";
import { ApplicationIntegrationType, InteractionContextType } from "discord.js";

import getEnvironmentArray from "../helpers/getEnvArray";
import { Reaction } from "./GifProvider";

export default abstract class ProtectedCommand extends Command {
  abstract override name: Reaction;
  abstract override description: string;

  public constructor(context: Command.LoaderContext, options: Command.Options) {
    super(context, { ...options });
  }

  public override registerApplicationCommands(registry: ApplicationCommandRegistry): void {
    registry.registerChatInputCommand(builder => builder
      .setName(this.name)
      .setDescription(this.description)
      .setContexts(InteractionContextType.Guild, InteractionContextType.PrivateChannel, InteractionContextType.BotDM)
      .setIntegrationTypes(ApplicationIntegrationType.UserInstall),
    );
  }

  public override async chatInputRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    if (!getEnvironmentArray("COUPLE").includes(interaction.user.id)) {
      await interaction.reply({ "content": "You are not allowed to use this command.", "ephemeral": true });

      return;
    }

    await this.onRun(interaction);
  }

  public abstract onRun(interaction: Command.ChatInputCommandInteraction): Promise<void>;
}
