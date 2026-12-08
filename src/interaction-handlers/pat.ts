import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class PatButtonHandler extends ConsentButtonHandler {
  name = "pat" as const;

  embedAcceptTitle = "🖐️ {} pats {} on the head!";
  embedAcceptDescription = "*Good partner. Approved.*\n\n-# {} head pats delivered and counted.";

  embedDeclineTitle = "💔 {} ducked away from {}'s hand...";
  embedDeclineDescription = "*No pets today, apparently.*";
}
