import ReactionCommand from "../../classes/ReactionCommand";

export class AirkissCommand extends ReactionCommand {
  name = "airkiss" as const;
  description = "blow an air kiss";

  embedTitle = "😘 {} blows an air kiss!";
  embedDescription = "*Blown with enough exaggeration to be seen from orbit.*";
}
