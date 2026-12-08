import DynamicCommand from "../../classes/DynamicCommand";

export class PatCommand extends DynamicCommand {
  name = "pat" as const;
  description = "pat";

  embedTitle = "🖐️ {} pats {} on the head!";
  embedDescription = "*Good partner. Approved.*\n\n-# {} head pats delivered and counted.";
}
