import ReactionCommand from "../../classes/ReactionCommand";

export class SneezeCommand extends ReactionCommand {
  name = "sneeze" as const;
  description = "sneeze";

  embedTitle = "🤧 {} sneezes!";
  embedDescription = "*Bless you, wherever you are.*";
}
