import ReactionCommand from "../../classes/ReactionCommand";

export class CoolCommand extends ReactionCommand {
  name = "cool" as const;
  description = "be cool";

  embedTitle = "😎 {} is cool!";
  embedDescription = "*Somehow cooler in slow motion.*";
}
