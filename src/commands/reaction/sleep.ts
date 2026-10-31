import ReactionCommand from "../../classes/ReactionCommand";

export class SleepCommand extends ReactionCommand {
  name = "sleep" as const;
  description = "sleep";

  embedTitle = "😴 {} sleeps!";
  embedDescription = "*Offline until further notice.*";
}
