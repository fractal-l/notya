import ReactionCommand from "../../classes/ReactionCommand";

export class LaughCommand extends ReactionCommand {
  name = "laugh" as const;
  description = "laugh";

  embedTitle = "😂 {} laughs!";
  embedDescription = "*The kind of laugh that makes others laugh too.*";
}
