import ReactionCommand from "../../classes/ReactionCommand";

export class WinkCommand extends ReactionCommand {
  name = "wink" as const;
  description = "wink";

  embedTitle = "😉 {} winks!";
  embedDescription = "*A whole conversation in one eye.*";
}
