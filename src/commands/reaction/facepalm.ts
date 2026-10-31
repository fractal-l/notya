import ReactionCommand from "../../classes/ReactionCommand";

export class FacepalmCommand extends ReactionCommand {
  name = "facepalm" as const;
  description = "facepalm";

  embedTitle = "🤦 {} facepalms!";
  embedDescription = "*The palm meets the face. Again.*";
}
