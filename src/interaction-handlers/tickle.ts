import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class TickleButtonHandler extends ConsentButtonHandler {
  name = "tickle";

  embedAcceptTitle = "🪶 {} tickles {}!";
  embedAcceptDescription = "*Ribs are apparently a weak point.*\n\n-# {} rounds of tickles survived.";
  embedAcceptImage = (): Promise<string> => gifProvider.fetch("tickle");

  embedDeclineTitle = "💔 {} is immune to {}'s tickling...";
  embedDeclineDescription = "*An impressive display of self-control.*";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
