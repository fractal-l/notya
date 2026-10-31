import { GifConsentButtonHandler } from "../classes/GifConsentCommand";

export class HugButtonHandler extends GifConsentButtonHandler {
  name = "hug" as const;

  embedAcceptTitle = "🫂 {} wraps {} in a hug!";
  embedAcceptDescription = "*Arms open, waiting patiently (mostly).*\n\n-# That makes {} hugs in total.";

  embedDeclineTitle = "💔 {} stepped back before the hug could land, {}...";
  embedDeclineDescription = "*Careful — that's a rare offer.*";
}
