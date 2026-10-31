import ReactionCommand from "../../classes/ReactionCommand";

export class ShoutCommand extends ReactionCommand {
  name = "shout" as const;
  description = "shout";

  embedTitle = "📢 {} shouts!";
  embedDescription = "*Volume set to 'dimensional'.*";
}
