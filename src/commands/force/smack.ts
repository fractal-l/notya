import ForceCommand from "../../classes/ForceCommand";

export class SmackCommand extends ForceCommand {
  name = "smack" as const;
  description = "smack";

  embedTitle = "😤 {} smacks {}!";
  embedDescription = "*A firm reminder to behave.*\n\n-# Smacks handed out: {}.";
}
