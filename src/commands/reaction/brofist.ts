import ReactionCommand from "../../classes/ReactionCommand";

export class BrofistCommand extends ReactionCommand {
  name = "brofist" as const;
  description = "bro-fist";

  embedTitle = "🤝 {} throws a bro-fist!";
  embedDescription = "*The handshake's cooler cousin.*";
}
