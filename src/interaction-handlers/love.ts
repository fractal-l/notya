import { GifConsentButtonHandler } from "../classes/GifConsentCommand";

export class LoveButtonHandler extends GifConsentButtonHandler {
  name = "love" as const;

  embedAcceptTitle = "❤️ {} tells {} they love them!";
  embedAcceptDescription = "*Three little words, and a very big feeling.*\n\n-# That's {} times love was spoken out loud.";

  embedDeclineTitle = "💔 {} couldn't say it back to {}...";
  embedDeclineDescription = "*Some words need more time.*";
}
