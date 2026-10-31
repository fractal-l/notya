import ReactionCommand from "../../classes/ReactionCommand";

export class YesCommand extends ReactionCommand {
  name = "yes" as const;
  description = "say yes";

  embedTitle = "✅ {} says yes!";
  embedDescription = "*Decisive. No notes.*";
}
