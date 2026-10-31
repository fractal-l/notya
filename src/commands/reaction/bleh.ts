import ReactionCommand from "../../classes/ReactionCommand";

export class BlehCommand extends ReactionCommand {
  name = "bleh" as const;
  description = "bleh";

  embedTitle = "😝 {} blehs!";
  embedDescription = "*A full-body 'no thanks'.*";
}
