import { InteractionHandler, InteractionHandlerTypes } from "@sapphire/framework";
import { ButtonInteraction, EmbedBuilder } from "discord.js";
import { dataManager } from "../classes/DataManager";
import getNames from "../helpers/getNames";

export class CuddleButtonHandler extends InteractionHandler {
  public constructor(ctx: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
    super(ctx, {
      ...options,
      interactionHandlerType: InteractionHandlerTypes.Button,
    });
  }

  public override parse(interaction: ButtonInteraction) {
    if (interaction.customId !== "cuddle_accept" && interaction.customId !== "cuddle_decline") {
      return this.none();
    }

    return this.some();
  }

  public override async run(interaction: ButtonInteraction) {
    // remove buttons
    await interaction.update({
      components: [],
    });

    const [first, second] = await getNames(interaction);

    if (interaction.customId === "cuddle_accept") {
      await dataManager.increment("cuddle");

      const embed = new EmbedBuilder()
        .setColor(0x8000ff)
        .setTitle(`💘 ${second} cuddles with ${first}! 💘`)
        .setDescription(`*\*///\**\n\n-# They've had ${await dataManager.getCount("cuddle")} cuddles together!`)
        .setImage(
          "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWZxdjViNzFqZGVlYzhzcmQzOXlkdmhxb21jb2FsdGpiYXJoNW1qaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BXrwTdoho6hkQ/giphy.gif",
        );

      return interaction.followUp({ embeds: [embed] });
    }

    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`💔 ${second} declined cuddles with ${first}! 💔`)
      .setDescription("busy?.. okay i can understand")
      .setImage(
        "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGNreHN2dDY5NjFmdmtvODI3aGppa2Jrand4eDhpaXhnZmlwNG9wbCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Eaz1MwJMRyUur6IyjM/giphy.gif",
      );

    return interaction.followUp({ embeds: [embed] });
  }
}
