import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class PinchButtonHandler extends ConsentButtonHandler {
  name = "pinch";

  embedAcceptTitle = "🤏 {} pinches {}!";
  embedAcceptDescription = "*A tiny twist with a very loud reaction.*\n\n-# {} pinches. Some were probably accidents.";
  embedAcceptImage = (): Promise<string> => gifProvider.fetch("pinch");

  embedDeclineTitle = "💔 {} escaped {}'s pinching fingers...";
  embedDeclineDescription = "*Quick reflexes save the day.*";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
