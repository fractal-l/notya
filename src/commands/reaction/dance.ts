import ReactionCommand from "../../classes/ReactionCommand";

export class DanceCommand extends ReactionCommand {
  name = "dance" as const;
  description = "dance";

  embedTitle = "💃 {} dances!";
  embedDescription = "*No music required, apparently.*";
}
