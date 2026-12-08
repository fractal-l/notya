import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class BiteButtonHandler extends ConsentButtonHandler {
  name = "bite" as const;

  embedAcceptTitle = "🦷 {} sinks their teeth into {}!";
  embedAcceptDescription = "*Marking territory, apparently.*\n\n-# That's {} bites on record.";

  embedDeclineTitle = "💔 {} bared their teeth at {}, then thought better of it...";
  embedDeclineDescription = "*A toothy 'no' is still a no.*";
}
