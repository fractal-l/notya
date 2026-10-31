import ReactionCommand from "../../classes/ReactionCommand";

export class HappyCommand extends ReactionCommand {
  name = "happy" as const;
  description = "be happy";

  embedTitle = "😊 {} is happy!";
  embedDescription = "*Unreasonably pleased about something small.*";
}
