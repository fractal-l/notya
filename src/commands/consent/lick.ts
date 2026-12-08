import { ConsentCommand } from "../../classes/ConsentCommand";

export class LickCommand extends ConsentCommand {
  name = "lick" as const;
  description = "lick";

  embedTitle = "👅 {} asks permission to lick {}!";
  embedDescription = "*Yes, really. They're asking nicely.*\n\n-# An astonishing {} licks between them.";
}
