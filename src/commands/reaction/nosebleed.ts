import ReactionCommand from "../../classes/ReactionCommand";

export class NosebleedCommand extends ReactionCommand {
  name = "nosebleed" as const;
  description = "get a nosebleed";

  embedTitle = "🩸 {} gets a nosebleed!";
  embedDescription = "*Apparently that was a little too much to handle.*";
}
