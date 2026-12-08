import { ConsentCommand } from "../../classes/ConsentCommand";

export class KissCommand extends ConsentCommand {
  name = "kiss" as const;
  description = "love you";

  embedTitle = "💖 {} leans in toward {}, waiting...";
  embedDescription = "*A tiny pause. A very important pause.*\n\n-# They've shared {} kisses so far.";
}
