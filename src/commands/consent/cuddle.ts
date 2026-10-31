import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { ActionRowBuilder, ButtonBuilder, EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import getGif from "../../integration";
import { ButtonStyle } from "discord.js";

export class CuddleCommand extends ProtectedCommand {
  name = "cuddle";
  description = "may i have cuddles?";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle(`💘 ${first} asks for cuddles from ${second}! 💘`)
      .setDescription(`*i want to cuddle..*`);

    const gifUrl = await getGif("anime blushing");
    if (gifUrl) {
      embed.setImage(gifUrl);
    }

    const acceptButton = new ButtonBuilder().setCustomId("cuddle_accept").setLabel("💖 Accept").setStyle(ButtonStyle.Success);
    const declineButton = new ButtonBuilder().setCustomId("cuddle_decline").setLabel("🥀 Pull back").setStyle(ButtonStyle.Danger);
    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(acceptButton, declineButton);

    interaction.reply({ embeds: [embed], components: [row] });
  }
}
