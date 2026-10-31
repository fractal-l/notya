import ReactionCommand from "../../classes/ReactionCommand";

export class BlushCommand extends ReactionCommand {
  name = "blush" as const;
  description = "blush";

  embedTitle = "😳 {} blushes!";
  embedDescription = "*Hot cheeks, no explanation given.*";
}
