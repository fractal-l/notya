import ReactionCommand from "../../classes/ReactionCommand";

export class HeadbangCommand extends ReactionCommand {
  name = "headbang" as const;
  description = "headbang";

  embedTitle = "🤘 {} headbangs!";
  embedDescription = "*Air guitar strongly recommended.*";
}
