import ReactionCommand from "../../classes/ReactionCommand";

export class CryCommand extends ReactionCommand {
  name = "cry" as const;
  description = "cry";

  embedTitle = "😢 {} cries!";
  embedDescription = "*Tissues not provided. Hugs are.*";
}
