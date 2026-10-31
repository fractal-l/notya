import ReactionCommand from "../../classes/ReactionCommand";

export class YawnCommand extends ReactionCommand {
  name = "yawn" as const;
  description = "yawn";

  embedTitle = "🥱 {} yawns!";
  embedDescription = "*Bed is calling. Loudly.*";
}
