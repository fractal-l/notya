import GifForceCommand from "../../classes/GifForceCommand";

export class SlapCommand extends GifForceCommand {
  name = "slap" as const;
  description = "slap";

  embedTitle = "🖐️ {} slaps {}!";
  embedDescription = "*The classic open-handed response to nonsense.*\n\n-# That's {} slaps delivered.";
}
