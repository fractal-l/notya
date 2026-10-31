import ReactionCommand from "../../classes/ReactionCommand";

export class AngrystareCommand extends ReactionCommand {
  name = "angrystare" as const;
  description = "stare angrily";

  embedTitle = "😠 {} angrily stares!";
  embedDescription = "*Somewhere, a mistake was made.*";
}
