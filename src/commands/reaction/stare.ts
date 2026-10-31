import ReactionCommand from "../../classes/ReactionCommand";

export class StareCommand extends ReactionCommand {
  name = "stare" as const;
  description = "stare";

  embedTitle = "👁️ {} stares!";
  embedDescription = "*No blinking. No explanation.*";
}
