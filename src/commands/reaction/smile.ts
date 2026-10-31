import ReactionCommand from "../../classes/ReactionCommand";

export class SmileCommand extends ReactionCommand {
  name = "smile" as const;
  description = "smile";

  embedTitle = "😊 {} smiles!";
  embedDescription = "*Nothing happened. Everything is fine.*";
}
