import { SapphireClient } from "@sapphire/framework";
import { GatewayIntentBits } from "discord.js";
import getEnvArray from "./helpers/getEnvArray";

if (!process.env.COUPLE || getEnvArray("COUPLE").length !== 2) {
  throw new Error("invalid couple");
}

if (!process.env.GIPHY_TOKEN) {
  throw new Error("invalid giphy token");
}

const client = new SapphireClient({
  intents: [GatewayIntentBits.Guilds],
});

client.login(process.env.BOT_TOKEN);
