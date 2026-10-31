import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class PatButtonHandler extends ConsentButtonHandler {
  name = "pat";

  embedAcceptTitle = "🖐️ {} pats {} on the head!";
  embedAcceptDescription = "*Good partner. Approved.*\n\n-# {} head pats delivered and counted.";
  embedAcceptImage = (): Promise<string> => gifProvider.fetch("pat");

  embedDeclineTitle = "💔 {} ducked away from {}'s hand...";
  embedDeclineDescription = "*No pets today, apparently.*";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
