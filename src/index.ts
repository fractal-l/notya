import { SapphireClient } from "@sapphire/framework";
import { GatewayIntentBits } from "discord.js";

import { dataManager } from "./classes/DataManager";
import getEnvironmentArray from "./helpers/getEnvArray";

const couple = getEnvironmentArray("COUPLE");

if (couple.length !== 2 || new Set(couple).size !== 2 || couple.some(id => !(/^\d{17,20}$/).test(id))) {
  throw new Error("COUPLE must contain two distinct Discord user IDs");
}

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN environment variable is required");
}

const client = new SapphireClient({
  "intents": [GatewayIntentBits.Guilds],
});

async function shutdown(): Promise<void> {
  await client.destroy();
  await dataManager.close();
  process.exitCode = 0;
}

process.once("SIGINT", () => {
  void shutdown().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
});

process.once("SIGTERM", () => {
  void shutdown().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
});

await client.login(token);
