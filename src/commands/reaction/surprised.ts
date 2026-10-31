import ReactionCommand from "../../classes/ReactionCommand";

export class SurprisedCommand extends ReactionCommand {
  name = "surprised" as const;
  description = "be surprised";

  embedTitle = "😲 {} is surprised!";
  embedDescription = "*The face arrived before the thought.*";
}
