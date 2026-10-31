import { GifConsentButtonHandler } from "../classes/GifConsentCommand";

export class NuzzleButtonHandler extends GifConsentButtonHandler {
  name = "nuzzle" as const;

  embedAcceptTitle = "🐾 {} nuzzles into {}!";
  embedAcceptDescription = "*Foreheads, cheeks, a little bit of fur logic.*\n\n-# They've nuzzled {} times.";

  embedDeclineTitle = "💔 {} isn't in the mood to be nuzzled, {}...";
  embedDeclineDescription = "*Respect the personal space.*";
}
