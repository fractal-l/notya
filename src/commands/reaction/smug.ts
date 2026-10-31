import ReactionCommand from "../../classes/ReactionCommand";

export class SmugCommand extends ReactionCommand {
  name = "smug" as const;
  description = "smirk";

  embedTitle = "😏 {} smirks!";
  embedDescription = "*They know something you don't.*";
}
