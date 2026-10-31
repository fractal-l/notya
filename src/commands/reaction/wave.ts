import ReactionCommand from "../../classes/ReactionCommand";

export class WaveCommand extends ReactionCommand {
  name = "wave" as const;
  description = "wave";

  embedTitle = "👋 {} waves!";
  embedDescription = "*A greeting with questionable enthusiasm.*";
}
