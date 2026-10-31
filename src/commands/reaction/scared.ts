import ReactionCommand from "../../classes/ReactionCommand";

export class ScaredCommand extends ReactionCommand {
  name = "scared" as const;
  description = "be scared";

  embedTitle = "😱 {} is scared!";
  embedDescription = "*Every shadow is suddenly suspicious.*";
}
