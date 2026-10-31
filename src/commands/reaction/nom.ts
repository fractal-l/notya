import ReactionCommand from "../../classes/ReactionCommand";

export class NomCommand extends ReactionCommand {
  name = "nom" as const;
  description = "nom";

  embedTitle = "🍽️ {} noms!";
  embedDescription = "*Chewing through the problem, one bite at a time.*";
}
