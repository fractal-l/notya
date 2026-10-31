import GifConsentCommand from "../../classes/GifConsentCommand";

export class LickCommand extends GifConsentCommand {
  name = "lick" as const;
  description = "lick";

  embedTitle = "👅 {} asks permission to lick {}!";
  embedDescription = "*Yes, really. They're asking nicely.*\n\n-# An astonishing {} licks between them.";
}
