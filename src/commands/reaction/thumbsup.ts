import ReactionCommand from "../../classes/ReactionCommand";

export class ThumbsupCommand extends ReactionCommand {
  name = "thumbsup" as const;
  description = "give a thumbs up";

  embedTitle = "👍 {} gives a thumbs up!";
  embedDescription = "*One thumb. Infinite approval.*";
}
