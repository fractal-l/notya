import { ConsentButtonHandler } from "../classes/ConsentCommand";
import { gifProvider } from "../classes/GifProvider";

export class SexButtonHandler extends ConsentButtonHandler {
  name = "sex";

  embedAcceptTitle = "💘 {} has sex with {}!";
  embedAcceptDescription = "*A question for behind closed doors.*\n\n-# They've been close {} times now.";
  embedAcceptImage = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmxzZ3N1aDlpaTZzNTZqc3Ftc3JtZWp0d2l2a3NtaXhybzZ0bTE0YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/R8AXIi6qw6alK9QdLp/giphy.gif";

  embedDeclineTitle = "💔 {} declined sex with {}!";
  embedDeclineDescription = "why did you do that..\n\n -# this is so sad.. well, i think im gonna kill myself";
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
