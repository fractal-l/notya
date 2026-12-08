import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class CuddleButtonHandler extends ConsentButtonHandler {
  name = "cuddle" as const;

  embedAcceptTitle = "💘 {} cuddles up with {}!";
  embedAcceptDescription = "*The blankets are warm, and there's room for two...*\n\n-# That's their {}th cuddle session.";

  embedDeclineTitle = "💔 {} isn't in a cuddly mood, {}...";
  embedDeclineDescription = "*Maybe later — the blanket fort can wait.*";
}
