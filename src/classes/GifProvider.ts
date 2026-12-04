import { fetch } from "bun";

export type Reaction =
  | "airkiss"
  | "angrystare"
  | "bite"
  | "bleh"
  | "blush"
  | "brofist"
  | "celebrate"
  | "cheers"
  | "clap"
  | "confused"
  | "cool"
  | "cry"
  | "cuddle"
  | "dance"
  | "drool"
  | "evillaugh"
  | "facepalm"
  | "handhold"
  | "happy"
  | "headbang"
  | "hug"
  | "huh"
  | "kiss"
  | "laugh"
  | "lick"
  | "love"
  | "mad"
  | "nervous"
  | "no"
  | "nom"
  | "nosebleed"
  | "nuzzle"
  | "nyah"
  | "pat"
  | "peek"
  | "pinch"
  | "poke"
  | "pout"
  | "punch"
  | "roll"
  | "run"
  | "sad"
  | "scared"
  | "shout"
  | "shrug"
  | "shy"
  | "sigh"
  | "sing"
  | "sip"
  | "slap"
  | "sleep"
  | "slowclap"
  | "smack"
  | "smile"
  | "smug"
  | "sneeze"
  | "sorry"
  | "stare"
  | "stop"
  | "surprised"
  | "sweat"
  | "thumbsup"
  | "tickle"
  | "tired"
  | "wave"
  | "wink"
  | "woah"
  | "yawn"
  | "yay"
  | "yes";

export interface GifProvider {
  fetch(reaction: Reaction): Promise<string>;
}

abstract class BaseGifProvider implements GifProvider {
  abstract readonly BASE_URL: string;

  async fetch(reaction: Reaction): Promise<string> {
    try {
      const response = await fetch(this.buildUrl(reaction));
      if (!response.ok) return "";
      return this.extractUrl(await response.json());
    } catch {
      return "";
    }
  }

  protected abstract buildUrl(reaction: Reaction): string;
  protected abstract extractUrl(data: unknown): string;
}

export class OtakuGifsProvider extends BaseGifProvider {
  readonly BASE_URL = "https://api.otakugifs.xyz";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/gif?reaction=${reaction}`;
  }

  protected extractUrl(data: unknown): string {
    return (data as { url: string }).url;
  }
}

export class PurrBotProvider extends BaseGifProvider {
  readonly BASE_URL = "https://purrbot.site/api/img/sfw";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}/gif`;
  }

  protected extractUrl(data: unknown): string {
    const { link } = data as { link: string };
    return link;
  }
}

export class NekosBestProvider extends BaseGifProvider {
  readonly BASE_URL = "https://nekos.best/api/v2";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}`;
  }

  protected extractUrl(data: unknown): string {
    const { results } = data as { results: { url: string }[] };
    return results[0]?.url ?? "";
  }
}

export class WaifuPicsProvider extends BaseGifProvider {
  readonly BASE_URL = "https://api.waifu.pics/sfw";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}`;
  }

  protected extractUrl(data: unknown): string {
    return (data as { url: string }).url;
  }
}

export class GifProviderRegistry {
  private providers: GifProvider[] = [];
  private index = 0;

  register(...providers: GifProvider[]): this {
    this.providers.push(...providers);
    return this;
  }

  async fetch(reaction: Reaction): Promise<string> {
    if (this.providers.length === 0) return "";

    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.providers[(this.index + i) % this.providers.length];
      if (!provider) continue;
      const url = await provider.fetch(reaction);
      if (url) {
        this.index = (this.index + i + 1) % this.providers.length;
        return url;
      }
    }

    return "";
  }
}

export const gifProvider = new GifProviderRegistry().register(
  new OtakuGifsProvider(),
  new PurrBotProvider(),
  new NekosBestProvider(),
  new WaifuPicsProvider(),
);
