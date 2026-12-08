import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class PokeButtonHandler extends ConsentButtonHandler {
  name = "poke" as const;

  embedAcceptTitle = "👆 {} pokes {}!";
  embedAcceptDescription = "*Just one finger. Just to check you're still there.*\n\n-# {} pokes so far — and counting.";

  embedDeclineTitle = "💔 {} dodged {}'s poke...";
  embedDeclineDescription = "*The attention request was denied.*";
}
