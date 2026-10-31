import GifConsentCommand from "../../classes/GifConsentCommand";

export class KissCommand extends GifConsentCommand {
  name = "kiss" as const;
  description = "love you";

  embedTitle = "💖 {} leans in toward {}, waiting...";
  embedDescription = "*A tiny pause. A very important pause.*\n\n-# They've shared {} kisses so far.";
}
