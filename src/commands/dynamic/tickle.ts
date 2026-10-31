import DynamicCommand from "../../classes/DynamicCommand";

export class TickleCommand extends DynamicCommand {
  name = "tickle";
  description = "tickle";

  embedTitle = "🪶 {} tickles {}!";
  embedDescription = "*Ribs are apparently a weak point.*\n\n-# {} rounds of tickles survived.";
}
