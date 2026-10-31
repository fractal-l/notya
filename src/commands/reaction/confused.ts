import ReactionCommand from "../../classes/ReactionCommand";

export class ConfusedCommand extends ReactionCommand {
  name = "confused" as const;
  description = "act confused";

  embedTitle = "❓ {} is confused!";
  embedDescription = "*Even the gif looks unsure.*";
}
