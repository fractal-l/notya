import ReactionCommand from "../../classes/ReactionCommand";

export class NoCommand extends ReactionCommand {
  name = "no" as const;
  description = "say no";

  embedTitle = "🙅 {} says no!";
  embedDescription = "*A whole sentence delivered in one word.*";
}
