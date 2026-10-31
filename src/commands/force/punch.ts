import GifForceCommand from "../../classes/GifForceCommand";

export class PunchCommand extends GifForceCommand {
  name = "punch" as const;
  description = "punch";

  embedTitle = "👊 {} punches {}!";
  embedDescription = "*A cartoon punch — dramatic windup, minimal damage.*\n\n-# Punch counter: {}.";
}
