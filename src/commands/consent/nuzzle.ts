import { ConsentCommand } from "../../classes/ConsentCommand";

export class NuzzleCommand extends ConsentCommand {
  name = "nuzzle" as const;
  description = "nuzzle";

  embedTitle = "🐾 {} asks to nuzzle {}!";
  embedDescription = "*Foreheads, cheeks, a little bit of fur logic.*\n\n-# They've nuzzled {} times.";
}
