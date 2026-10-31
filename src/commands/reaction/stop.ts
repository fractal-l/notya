import ReactionCommand from "../../classes/ReactionCommand";

export class StopCommand extends ReactionCommand {
  name = "stop" as const;
  description = "say stop";

  embedTitle = "🛑 {} says 'stop'!";
  embedDescription = "*A full stop in human form.*";
}
