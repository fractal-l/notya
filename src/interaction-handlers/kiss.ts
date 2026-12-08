import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class KissButtonHandler extends ConsentButtonHandler {
  name = "kiss" as const;

  embedAcceptTitle = "💖 {} kisses {}!";
  embedAcceptDescription = "*A tiny pause. A very important pause.*\n\n-# They've shared {} kisses so far.";

  embedDeclineTitle = "💔 {} turned away just in time, {}...";
  embedDeclineDescription = "*The moment passed, but the blush didn't.*";
}
