import { Command, InteractionHandler, InteractionHandlerTypes } from "@sapphire/framework";
import { ActionRowBuilder, ButtonBuilder, ButtonInteraction, ButtonStyle, EmbedBuilder } from "discord.js";
import getNames from "../helpers/getNames";
import { dataManager } from "./DataManager";
import ProtectedCommand from "./ProtectedCommand";
import buildEmbed from "../helpers/buildEmbed";

export abstract class ConsentCommand extends ProtectedCommand {
  abstract embedTitle: string;
  abstract embedDescription: string;
  abstract embedImage: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    await dataManager.increment(this.name);

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);
    const embed = buildEmbed(this.embedTitle, this.embedDescription, couple, count, this.embedImage);

    const acceptButton = new ButtonBuilder().setCustomId(`${this.name}_accept`).setLabel("💖 Accept").setStyle(ButtonStyle.Success);
    const declineButton = new ButtonBuilder().setCustomId(`${this.name}_decline`).setLabel("🥀 Pull back").setStyle(ButtonStyle.Danger);
    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(acceptButton, declineButton);

    await interaction.reply({ embeds: [embed], components: [row] });
  }
}

export abstract class ConsentButtonHandler extends InteractionHandler {
  abstract name: string;

  abstract embedAcceptTitle: string;
  abstract embedAcceptDescription: string;
  abstract embedAcceptImage: string;

  abstract embedDeclineTitle: string;
  abstract embedDeclineDescription: string;
  abstract embedDeclineImage: string;

  public constructor(ctx: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
    super(ctx, {
      ...options,
      interactionHandlerType: InteractionHandlerTypes.Button,
    });
  }

  public override parse(interaction: ButtonInteraction) {
    if (interaction.customId !== `${this.name}_accept` && interaction.customId !== `${this.name}_decline`) {
      return this.none();
    }

    return this.some();
  }

  public override async run(interaction: ButtonInteraction) {
    await interaction.update({ components: [] });

    const isAccept = interaction.customId === `${this.name}_accept`;

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);

    if (isAccept) {
      await dataManager.increment(`${this.name}`);
    }

    const embed = buildEmbed(
      isAccept ? this.embedAcceptTitle : this.embedDeclineTitle,
      isAccept ? this.embedAcceptDescription : this.embedDeclineDescription,
      couple,
      count,
      isAccept ? this.embedAcceptImage : this.embedDeclineImage,
    );

    return interaction.followUp({ embeds: [embed] });
  }
}
