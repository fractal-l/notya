import { ConsentCommand } from "../../classes/ConsentCommand";

export class LoveCommand extends ConsentCommand {
  name = "love" as const;
  description = "express love";

  embedTitle = "❤️ {} wants to tell {} something...";
  embedDescription = "*Three little words, and a very big feeling.*\n\n-# That's {} times love was spoken out loud.";
}
