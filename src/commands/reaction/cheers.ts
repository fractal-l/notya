import ReactionCommand from "../../classes/ReactionCommand";

export class CheersCommand extends ReactionCommand {
  name = "cheers" as const;
  description = "cheers";

  embedTitle = "🍻 {} cheers!";
  embedDescription = "*Glasses clink in spirit.*";
}
