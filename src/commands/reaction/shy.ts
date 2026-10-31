import ReactionCommand from "../../classes/ReactionCommand";

export class ShyCommand extends ReactionCommand {
  name = "shy" as const;
  description = "be shy";

  embedTitle = "☺️ {} is shy!";
  embedDescription = "*Trying very hard to be invisible.*";
}
