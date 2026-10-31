import ReactionCommand from "../../classes/ReactionCommand";

export class WoahCommand extends ReactionCommand {
  name = "woah" as const;
  description = "say woah";

  embedTitle = "😮 {} says 'woah'!";
  embedDescription = "*Words failed; the face did not.*";
}
