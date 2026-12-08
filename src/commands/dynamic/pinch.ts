import DynamicCommand from "../../classes/DynamicCommand";

export class PinchCommand extends DynamicCommand {
  name = "pinch" as const;
  description = "pinch";

  embedTitle = "🤏 {} pinches {}!";
  embedDescription = "*A tiny twist with a very loud reaction.*\n\n-# {} pinches. Some were probably accidents.";
}
