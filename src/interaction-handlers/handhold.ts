import { GifConsentButtonHandler } from "../classes/GifConsentCommand";

export class HandholdButtonHandler extends GifConsentButtonHandler {
  name = "handhold" as const;

  embedAcceptTitle = "🫴 {} takes {} by the hand!";
  embedAcceptDescription = "*Just a hand, warm and steady. Nothing more... for now.*\n\n-# They've held hands {} times now.";

  embedDeclineTitle = "💔 {} isn't ready to hold {}'s hand...";
  embedDeclineDescription = "*Hands can wait. Feelings don't.*";
}
