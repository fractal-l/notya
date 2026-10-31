import ReactionCommand from "../../classes/ReactionCommand";

export class SighCommand extends ReactionCommand {
  name = "sigh" as const;
  description = "sigh";

  embedTitle = "😮‍💨 {} sighs!";
  embedDescription = "*A breath with a whole backstory.*";
}
