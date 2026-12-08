import ForceCommand from "../../classes/ForceCommand";

export class PunchCommand extends ForceCommand {
  name = "punch" as const;
  description = "punch";

  embedTitle = "👊 {} punches {}!";
  embedDescription = "*A cartoon punch — dramatic windup, minimal damage.*\n\n-# Punch counter: {}.";
}
