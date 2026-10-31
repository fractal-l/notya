import ReactionCommand from "../../classes/ReactionCommand";

export class ShrugCommand extends ReactionCommand {
  name = "shrug" as const;
  description = "shrug";

  embedTitle = "🤷 {} shrugs!";
  embedDescription = "*The answer is a shoulder movement.*";
}
