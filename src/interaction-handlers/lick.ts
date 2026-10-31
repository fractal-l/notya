import { GifConsentButtonHandler } from "../classes/GifConsentCommand";

export class LickButtonHandler extends GifConsentButtonHandler {
  name = "lick" as const;

  embedAcceptTitle = "👅 {} licks {}!";
  embedAcceptDescription = "*Yes, really. They're asking nicely.*\n\n-# An astonishing {} licks between them.";

  embedDeclineTitle = "💔 {} would rather not be licked, {}...";
  embedDeclineDescription = "*A narrow escape, honestly.*";
}
