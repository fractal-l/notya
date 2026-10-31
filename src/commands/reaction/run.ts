import ReactionCommand from "../../classes/ReactionCommand";

export class RunCommand extends ReactionCommand {
  name = "run" as const;
  description = "run";

  embedTitle = "🏃 {} runs!";
  embedDescription = "*Already gone. You blinked.*";
}
