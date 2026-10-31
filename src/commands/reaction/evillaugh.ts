import ReactionCommand from "../../classes/ReactionCommand";

export class EvillaughCommand extends ReactionCommand {
  name = "evillaugh" as const;
  description = "evil laugh";

  embedTitle = "😈 {} evil-laughs!";
  embedDescription = "*A laugh that definitely precedes a plan.*";
}
