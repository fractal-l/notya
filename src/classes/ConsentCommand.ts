import { Command, InteractionHandler, InteractionHandlerTypes } from "@sapphire/framework";
import { ButtonInteraction } from "discord.js";
import { createConsentRow, parseConsentCustomId } from "../helpers/consentButtons";
import buildEmbed, { type EmbedImage } from "../helpers/buildEmbed";
import getNames, { getPartnerId } from "../helpers/getNames";
import { dataManager } from "./DataManager";
import ProtectedCommand from "./ProtectedCommand";
import { GifProviderRegistry, Reaction } from "./GifProvider";

export abstract class ConsentCommand extends ProtectedCommand {
  abstract embedTitle: string;
  abstract embedDescription: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const gifProvider = new GifProviderRegistry();
    const gifUrl = await gifProvider.fetch(this.name);

    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);
    const embed = await buildEmbed(this.embedTitle, this.embedDescription, couple, count, gifUrl);
    const row = createConsentRow(this.name, getPartnerId(interaction));

    await interaction.reply({ embeds: [embed], components: [row] });
  }
}

export abstract class ConsentButtonHandler extends InteractionHandler {
  abstract override name: Reaction;

  abstract embedAcceptTitle: string;
  abstract embedAcceptDescription: string;

  abstract embedDeclineTitle: string;
  abstract embedDeclineDescription: string;

  public constructor(ctx: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
    super(ctx, {
      ...options,
      interactionHandlerType: InteractionHandlerTypes.Button,
    });
  }

  public override parse(interaction: ButtonInteraction) {
    const parsed = parseConsentCustomId(interaction.customId);

    if (!parsed || parsed.name !== this.name) {
      return this.none();
    }

    return this.some();
  }

  public override async run(interaction: ButtonInteraction) {
    const parsed = parseConsentCustomId(interaction.customId);

    if (!parsed || interaction.user.id !== parsed.userId) {
      await interaction.reply({ content: "These buttons aren't for you.", ephemeral: true });
      return;
    }

    await interaction.update({ components: [] });

    const gifProvider = new GifProviderRegistry();

    const isAccept = parsed.action === "accept";
    const clicked = await getNames(interaction);
    const couple = isAccept ? [...clicked].reverse() : clicked;
    const count = await dataManager.getCount(this.name);
    const acceptGifUrl = await gifProvider.fetch(this.name);
    const declineGifUrl = await gifProvider.fetch("sad");

    if (isAccept) {
      await dataManager.increment(this.name);
    }

    const embed = await buildEmbed(
      isAccept ? this.embedAcceptTitle : this.embedDeclineTitle,
      isAccept ? this.embedAcceptDescription : this.embedDeclineDescription,
      couple,
      count,
      isAccept ? acceptGifUrl : declineGifUrl,
    );

    return interaction.followUp({ embeds: [embed] });
  }
}
