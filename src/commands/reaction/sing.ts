import ReactionCommand from "../../classes/ReactionCommand";

export class SingCommand extends ReactionCommand {
  name = "sing" as const;
  description = "sing";

  embedTitle = "🎶 {} sings!";
  embedDescription = "*Off-key is still key.*";
}
