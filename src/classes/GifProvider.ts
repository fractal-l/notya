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
  | "sex"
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
  fetch(reaction: Reaction, signal?: AbortSignal): Promise<string>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readUrl(data: unknown, key: string): string {
  if (!isRecord(data)) return "";

  const value = data[key];

  return typeof value === "string" ? value : "";
}

abstract class BaseGifProvider implements GifProvider {
  abstract readonly BASE_URL: string;

  async fetch(reaction: Reaction, signal = AbortSignal.timeout(2000)): Promise<string> {
    try {
      const response = await fetch(this.buildUrl(reaction), { signal });

      if (!response.ok) {
        console.warn(`${this.BASE_URL} returned ${response.status} for ${reaction}`);

        return "";
      }

      return this.extractUrl(await response.json());
    } catch (error) {
      if (!signal.aborted) {
        console.warn(`${this.BASE_URL} failed for ${reaction}:`, error instanceof Error ? error.message : error);
      }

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
    return readUrl(data, "url");
  }
}

export class PurrBotProvider extends BaseGifProvider {
  readonly BASE_URL = "https://purrbot.site/api/img/sfw";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}/gif`;
  }

  protected extractUrl(data: unknown): string {
    return readUrl(data, "link");
  }
}

export class NekosBestProvider extends BaseGifProvider {
  readonly BASE_URL = "https://nekos.best/api/v2";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}`;
  }

  protected extractUrl(data: unknown): string {
    if (!isRecord(data) || !Array.isArray(data.results)) return "";

    const first = data.results[0];

    return isRecord(first) && typeof first.url === "string" ? first.url : "";
  }
}

export class WaifuPicsProvider extends BaseGifProvider {
  readonly BASE_URL = "https://api.waifu.pics/sfw";

  protected buildUrl(reaction: Reaction): string {
    return `${this.BASE_URL}/${reaction}`;
  }

  protected extractUrl(data: unknown): string {
    return readUrl(data, "url");
  }
}

export class GifProviderRegistry {
  private readonly providers: GifProvider[] = [];
  private index = 0;

  register(...providers: GifProvider[]): this {
    this.providers.push(...providers);

    return this;
  }

  async fetch(reaction: Reaction, signal = AbortSignal.timeout(2500)): Promise<string> {
    if (this.providers.length === 0) return "";

    const start = this.index;

    this.index = (start + 1) % this.providers.length;

    for (let offset = 0; offset < this.providers.length; offset++) {
      const provider = this.providers[(start + offset) % this.providers.length];

      if (!provider || signal.aborted) continue;

      const url = await provider.fetch(reaction, signal);

      if (url) return url;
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
