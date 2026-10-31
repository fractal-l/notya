import ForceCommand from "./ForceCommand";
import { gifProvider, type Reaction } from "./GifProvider";

export default abstract class GifForceCommand extends ForceCommand {
  abstract override name: Reaction;

  embedImage = (): Promise<string> => gifProvider.fetch(this.name);
}
