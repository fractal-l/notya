import ReactionCommand from "../../classes/ReactionCommand";

export class CelebrateCommand extends ReactionCommand {
  name = "celebrate" as const;
  description = "celebrate";

  embedTitle = "🎉 {} celebrates!";
  embedDescription = "*Confetti not included, but the energy is.*";
}
