import ForceCommand from "../../classes/ForceCommand";

export class SlapCommand extends ForceCommand {
  name = "slap" as const;
  description = "slap";

  embedTitle = "🖐️ {} slaps {}!";
  embedDescription = "*The classic open-handed response to nonsense.*\n\n-# That's {} slaps delivered.";
}
