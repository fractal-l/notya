import { Command } from "@sapphire/framework";
import ProtectedCommand from "../../classes/ProtectedCommand";
import { ActionRowBuilder, ButtonBuilder, EmbedBuilder } from "@discordjs/builders";
import getNames from "../../helpers/getNames";
import getGif from "../../integration";
import { ButtonStyle } from "discord.js";

export class SexCommand extends ProtectedCommand {
  name = "sex";
  description = "yes do kids";

  override async onRun(interaction: Command.ChatInputCommandInteraction): Promise<void> {
    const [first, second] = await getNames(interaction);
    const embed = new EmbedBuilder().setColor(0x8000ff).setTitle(`💘 ${first} asks for sex from ${second}! 💘`).setDescription(`*\*///\**`);

    const gifUrl = await getGif("anime blushing");
    if (gifUrl) {
      embed.setImage(gifUrl);
    }

    const acceptButton = new ButtonBuilder().setCustomId("sex_accept").setLabel("💖 Accept").setStyle(ButtonStyle.Success);
    const declineButton = new ButtonBuilder().setCustomId("sex_decline").setLabel("🥀 Pull back").setStyle(ButtonStyle.Danger);
    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(acceptButton, declineButton);

    interaction.reply({ embeds: [embed], components: [row] });
  }
}
