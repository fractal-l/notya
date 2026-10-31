import ReactionCommand from "../../classes/ReactionCommand";

export class SweatCommand extends ReactionCommand {
  name = "sweat" as const;
  description = "sweat";

  embedTitle = "😅 {} sweats!";
  embedDescription = "*Nervous system: fully online.*";
}
