import ReactionCommand from "../../classes/ReactionCommand";

export class MadCommand extends ReactionCommand {
  name = "mad" as const;
  description = "be mad";

  embedTitle = "😡 {} is mad!";
  embedDescription = "*Steam may or may not be coming out of their ears.*";
}
