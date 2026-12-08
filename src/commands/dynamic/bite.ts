import DynamicCommand from "../../classes/DynamicCommand";

export class BiteCommand extends DynamicCommand {
  name = "bite" as const;
  description = "bite";

  embedTitle = "🦷 {} sinks their teeth into {}!";
  embedDescription = "*Marking territory, apparently.*\n\n-# That's {} bites on record.";
}
