import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class BiteButtonHandler extends ConsentButtonHandler {
  name = "bite";

  embedAcceptTitle = "🦷 {} sinks their teeth into {}!";
  embedAcceptDescription = "*Marking territory, apparently.*\n\n-# That's {} bites on record.";
  embedAcceptImage = (): Promise<string> => gifProvider.fetch("bite");

  embedDeclineTitle = "💔 {} bared their teeth at {}, then thought better of it...";
  embedDeclineDescription = "*A toothy 'no' is still a no.*";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
