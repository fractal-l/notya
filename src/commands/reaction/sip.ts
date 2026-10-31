import ReactionCommand from "../../classes/ReactionCommand";

export class SipCommand extends ReactionCommand {
  name = "sip" as const;
  description = "sip";

  embedTitle = "🥤 {} sips!";
  embedDescription = "*A slow, thoughtful drink.*";
}
