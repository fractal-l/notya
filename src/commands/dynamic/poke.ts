import DynamicCommand from "../../classes/DynamicCommand";

export class PokeCommand extends DynamicCommand {
  name = "poke" as const;
  description = "*pokes you* hey!!!";

  embedTitle = "👆 {} pokes {}!";
  embedDescription = "*Just one finger. Just to check you're still there.*\n\n-# {} pokes so far — and counting.";
}
