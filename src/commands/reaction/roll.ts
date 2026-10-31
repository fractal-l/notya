import ReactionCommand from "../../classes/ReactionCommand";

export class RollCommand extends ReactionCommand {
  name = "roll" as const;
  description = "roll your eyes";

  embedTitle = "🙄 {} rolls their eyes!";
  embedDescription = "*The eyes go up, the patience goes down.*";
}
