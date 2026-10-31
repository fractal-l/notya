import ReactionCommand from "../../classes/ReactionCommand";

export class ClapCommand extends ReactionCommand {
  name = "clap" as const;
  description = "clap";

  embedTitle = "👏 {} claps!";
  embedDescription = "*A standing ovation, from one person.*";
}
