import ReactionCommand from "../../classes/ReactionCommand";

export class TiredCommand extends ReactionCommand {
  name = "tired" as const;
  description = "be tired";

  embedTitle = "😮‍💨 {} is tired!";
  embedDescription = "*Running on fumes and spite.*";
}
