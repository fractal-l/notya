import ReactionCommand from "../../classes/ReactionCommand";

export class PoutCommand extends ReactionCommand {
  name = "pout" as const;
  description = "pout";

  embedTitle = "😤 {} pouts!";
  embedDescription = "*A small storm behind a small face.*";
}
