import { ConsentButtonHandler, ConsentCommand } from "./ConsentCommand";
import { gifProvider, type Reaction } from "./GifProvider";

export default abstract class GifConsentCommand extends ConsentCommand {
  abstract override name: Reaction;

  embedImage = (): Promise<string> => gifProvider.fetch(this.name);
}

export abstract class GifConsentButtonHandler extends ConsentButtonHandler {
  abstract override name: Reaction;

  embedAcceptImage = (): Promise<string> => gifProvider.fetch(this.name);
  embedDeclineImage = (): Promise<string> => gifProvider.fetch("sad");
}
