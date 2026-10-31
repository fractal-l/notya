import ReactionCommand from "../../classes/ReactionCommand";

export class YayCommand extends ReactionCommand {
  name = "yay" as const;
  description = "say yay";

  embedTitle = "🎉 {} says yay!";
  embedDescription = "*Small celebration, maximum sincerity.*";
}
