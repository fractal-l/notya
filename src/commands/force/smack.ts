import GifForceCommand from "../../classes/GifForceCommand";

export class SmackCommand extends GifForceCommand {
  name = "smack" as const;
  description = "smack";

  embedTitle = "😤 {} smacks {}!";
  embedDescription = "*A firm reminder to behave.*\n\n-# Smacks handed out: {}.";
}
