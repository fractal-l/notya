import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class PinchButtonHandler extends ConsentButtonHandler {
  name = "pinch" as const;

  embedAcceptTitle = "🤏 {} pinches {}!";
  embedAcceptDescription = "*A tiny twist with a very loud reaction.*\n\n-# {} pinches. Some were probably accidents.";

  embedDeclineTitle = "💔 {} escaped {}'s pinching fingers...";
  embedDeclineDescription = "*Quick reflexes save the day.*";
}
