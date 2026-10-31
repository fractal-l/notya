import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class PokeButtonHandler extends ConsentButtonHandler {
  name = "poke";

  embedAcceptTitle = "👆 {} pokes {}!";
  embedAcceptDescription = "*Just one finger. Just to check you're still there.*\n\n-# {} pokes so far — and counting.";
  embedAcceptImage = (): Promise<string> => gifProvider.fetch("poke");

  embedDeclineTitle = "💔 {} dodged {}'s poke...";
  embedDeclineDescription = "*The attention request was denied.*";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
