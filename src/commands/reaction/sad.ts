import ReactionCommand from "../../classes/ReactionCommand";

export class SadCommand extends ReactionCommand {
  name = "sad" as const;
  description = "be sad";

  embedTitle = "😢 {} is sad!";
  embedDescription = "*A quiet kind of gloom.*";
}
