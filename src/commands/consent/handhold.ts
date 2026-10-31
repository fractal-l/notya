import GifConsentCommand from "../../classes/GifConsentCommand";

export class HandholdCommand extends GifConsentCommand {
  name = "handhold" as const;
  description = "please let me feel your warm hands";

  embedTitle = "🫴 {} asks to hold {}'s hand!";
  embedDescription = "*Just a hand, warm and steady. Nothing more... for now.*\n\n-# They've held hands {} times now.";
}
