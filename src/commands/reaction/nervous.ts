import ReactionCommand from "../../classes/ReactionCommand";

export class NervousCommand extends ReactionCommand {
  name = "nervous" as const;
  description = "be nervous";

  embedTitle = "😰 {} is nervous!";
  embedDescription = "*Several thoughts at once, none of them calm.*";
}
