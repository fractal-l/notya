import ReactionCommand from "../../classes/ReactionCommand";

export class PeekCommand extends ReactionCommand {
  name = "peek" as const;
  description = "peek";

  embedTitle = "👀 {} peeks!";
  embedDescription = "*Only the eyes are involved. For now.*";
}
