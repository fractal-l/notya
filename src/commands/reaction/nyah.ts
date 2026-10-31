import ReactionCommand from "../../classes/ReactionCommand";

export class NyahCommand extends ReactionCommand {
  name = "nyah" as const;
  description = "say nyah";

  embedTitle = "😼 {} goes 'nya~'!";
  embedDescription = "*Cat energy, fully activated.*";
}
