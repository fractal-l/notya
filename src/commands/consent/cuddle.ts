import { ConsentCommand } from "../../classes/ConsentCommand";

export class CuddleCommand extends ConsentCommand {
  name = "cuddle" as const;
  description = "may i have cuddles?";

  embedTitle = "💘 {} asks {} for cuddles!";
  embedDescription = "*The blankets are warm, and there's room for two...*\n\n-# That's their {}th cuddle session.";
}
