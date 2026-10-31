import ReactionCommand from "../../classes/ReactionCommand";

export class SorryCommand extends ReactionCommand {
  name = "sorry" as const;
  description = "apologize";

  embedTitle = "🥺 {} apologizes!";
  embedDescription = "*An apology with its hands behind its back.*";
}
