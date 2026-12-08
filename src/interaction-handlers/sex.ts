import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class SexButtonHandler extends ConsentButtonHandler {
  name = "sex" as const;

  embedAcceptTitle = "💘 {} has sex with {}!";
  embedAcceptDescription = "*A question for behind closed doors.*\n\n-# They've been close {} times now.";

  embedDeclineTitle = "💔 {} declined sex with {}!";
  embedDeclineDescription = "*A no is a no — maybe another time.*";
}
