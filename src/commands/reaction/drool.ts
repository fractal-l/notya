import ReactionCommand from "../../classes/ReactionCommand";

export class DroolCommand extends ReactionCommand {
  name = "drool" as const;
  description = "drool";

  embedTitle = "🤤 {} drools!";
  embedDescription = "*Some things are just too tempting.*";
}
