import GifConsentCommand from "../../classes/GifConsentCommand";

export class HugCommand extends GifConsentCommand {
  name = "hug" as const;
  description = "please hug me hug me hug me";

  embedTitle = "🫂 {} asks for a hug from {}!";
  embedDescription = "*Arms open, waiting patiently (mostly).*\n\n-# That makes {} hugs in total.";
}
