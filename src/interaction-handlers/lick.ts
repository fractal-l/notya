import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class LickButtonHandler extends ConsentButtonHandler {
  name = "lick" as const;

  embedAcceptTitle = "👅 {} licks {}!";
  embedAcceptDescription = "*Yes, really. They're asking nicely.*\n\n-# An astonishing {} licks between them.";

  embedDeclineTitle = "💔 {} would rather not be licked, {}...";
  embedDeclineDescription = "*A narrow escape, honestly.*";
}
