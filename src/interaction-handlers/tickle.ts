import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class TickleButtonHandler extends ConsentButtonHandler {
  name = "tickle" as const;

  embedAcceptTitle = "🪶 {} tickles {}!";
  embedAcceptDescription = "*Ribs are apparently a weak point.*\n\n-# {} rounds of tickles survived.";

  embedDeclineTitle = "💔 {} is immune to {}'s tickling...";
  embedDeclineDescription = "*An impressive display of self-control.*";
}
