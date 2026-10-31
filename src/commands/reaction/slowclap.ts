import ReactionCommand from "../../classes/ReactionCommand";

export class SlowclapCommand extends ReactionCommand {
  name = "slowclap" as const;
  description = "slow clap";

  embedTitle = "👏 {} slow-claps!";
  embedDescription = "*One. Clap. At a time.*";
}
