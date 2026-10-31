import { InteractionHandler, InteractionHandlerTypes } from "@sapphire/framework";
import { ButtonInteraction, EmbedBuilder } from "discord.js";
import { dataManager } from "../classes/DataManager";
import getNames from "../helpers/getNames";

export class SexButtonHandler extends InteractionHandler {
  public constructor(ctx: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
    super(ctx, {
      ...options,
      interactionHandlerType: InteractionHandlerTypes.Button,
    });
  }

  public override parse(interaction: ButtonInteraction) {
    if (interaction.customId !== "sex_accept" && interaction.customId !== "sex_decline") {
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

    if (interaction.customId === "sex_accept") {
      await dataManager.increment("sex");

      const embed = new EmbedBuilder()
        .setColor(0x8000ff)
        .setTitle(`💘 ${second} has sex with ${first}! 💘`)
        .setDescription(`*\*///\**\n\n-# They've had ${await dataManager.getCount("sex")} sex together!`)
        .setImage(
          "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHA5b2IwbHkyajgybGlpY250Ym52eGljd29qdW9qbmtiZ2llZjJxYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/pCIK7bMyioNaM/giphy.gif",
        );

      return interaction.followUp({ embeds: [embed] });
    }

    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`💔 ${second} declined sex with ${first}! 💔`)
      .setDescription("why did you do that..\n\n -# this is so sad.. i think im gonna kill myself")
      .setImage(
        "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnM5YmZlNGQwenF2anE3YmVwbGVpbGlrc3RoY2NhYjN5emVkNHZ0bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/nXlLQ8jrTkEEIGhhDr/giphy.gif",
      );

    return interaction.followUp({ embeds: [embed] });
  }
}
