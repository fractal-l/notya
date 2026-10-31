import ReactionCommand from "../../classes/ReactionCommand";

export class HuhCommand extends ReactionCommand {
  name = "huh" as const;
  description = "say huh";

  embedTitle = "🤨 {} says 'huh?'!";
  embedDescription = "*One eyebrow raised, the other one questioning life.*";
}
