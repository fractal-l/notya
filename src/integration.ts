import { fetch } from "bun";

export default async function getGif(keyword: string) {
  const params = new URLSearchParams({
    api_key: process.env.GIPHY_TOKEN as string,
    q: keyword,
    limit: "25",
    bundle: "messaging_non_clips",
  });

  const response = await fetch(`https://api.giphy.com/v1/gifs/search?${params}`);
  if (!response.ok) {
    return undefined;
  }

  const { data } = await response.json();
  if (!data?.length) {
    return undefined;
  }

  const gif = data[Math.floor(Math.random() * data.length)];
  return gif.images.original.url as string;
}

export async function getRelatedGif(gif_id: string) {
  const params = new URLSearchParams({
    api_key: process.env.GIPHY_TOKEN as string,
    q: gif_id,
    limit: "25",
  });

  const response = await fetch(`https://api.giphy.com/v1/gifs/related?${params}`);
  if (!response.ok) {
    return undefined;
  }

  const { data } = await response.json();
  if (!data?.length) {
    return undefined;
  }

  const gif = data[Math.floor(Math.random() * data.length)];
  return gif.images.original.url as string;
}
