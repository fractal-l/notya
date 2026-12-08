import { Command, InteractionHandler, InteractionHandlerTypes } from "@sapphire/framework";
import { ButtonInteraction } from "discord.js";

import buildEmbed from "../helpers/buildEmbed";
import { createConsentRow, parseConsentCustomId } from "../helpers/consentButtons";
import getNames, { getPartnerId } from "../helpers/getNames";
import { dataManager } from "./DataManager";
import { gifProvider, type Reaction } from "./GifProvider";
import ProtectedCommand from "./ProtectedCommand";

export abstract class ConsentCommand extends ProtectedCommand {
  abstract embedTitle: string;
  abstract embedDescription: string;

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const gifUrl = await gifProvider.fetch(this.name);
    const couple = await getNames(interaction);
    const count = await dataManager.getCount(this.name);
    const embed = await buildEmbed(this.embedTitle, this.embedDescription, couple, count, gifUrl);
    const row = createConsentRow(this.name, getPartnerId(interaction));

    await interaction.reply({ "embeds": [embed], "components": [row] });
  }
}

export abstract class ConsentButtonHandler extends InteractionHandler {
  abstract override name: Reaction;

  abstract embedAcceptTitle: string;
  abstract embedAcceptDescription: string;

  abstract embedDeclineTitle: string;
  abstract embedDeclineDescription: string;

  public constructor(context: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
    super(context, {
      ...options,
      "interactionHandlerType": InteractionHandlerTypes.Button,
    });
  }

  public override parse(interaction: ButtonInteraction) {
    const parsed = parseConsentCustomId(interaction.customId);

    if (!parsed || parsed.name !== this.name) {
      return this.none();
    }

    return this.some();
  }

  public override async run(interaction: ButtonInteraction): Promise<void> {
    const parsed = parseConsentCustomId(interaction.customId);

    if (!parsed || interaction.user.id !== parsed.userId) {
      await interaction.reply({ "content": "These buttons aren't for you.", "ephemeral": true });

      return;
    }

    await interaction.update({ "content": "…", "embeds": [], "components": [] });

    try {
      const isAccept = parsed.action === "accept";
      const clicked = await getNames(interaction);
      const couple = isAccept ? [...clicked].reverse() : clicked;

      if (isAccept) {
        await dataManager.increment(this.name);
      }

      const count = await dataManager.getCount(this.name);
      const gifUrl = await gifProvider.fetch(isAccept ? this.name : "sad");
      const embed = await buildEmbed(
        isAccept ? this.embedAcceptTitle : this.embedDeclineTitle,
        isAccept ? this.embedAcceptDescription : this.embedDeclineDescription,
        couple,
        count,
        gifUrl,
      );

      await interaction.followUp({ "embeds": [embed] });
    } catch (error) {
      console.error("Consent handler failed:", error);
      await interaction.followUp({ "content": "Couldn't complete that action.", "ephemeral": true }).catch(() => null);
    }
  }
}
