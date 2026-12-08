/**
 * Loads the Outfit TTF for `next/og`, which cannot use `next/font`.
 * Returns null if the fetch fails so a generated image degrades to the
 * default face rather than failing the build.
 */
export async function outfit(weight: 400 | 500): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Outfit:wght@${weight}`, {
      headers: {
        // Google serves TTF rather than WOFF2 to older user agents, and
        // Satori needs TTF/OTF.
        "User-Agent":
          "Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/47 Safari/537.36",
      },
    }).then((r) => r.text());

    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500;
  style: "normal";
};

export function toFonts(
  entries: Array<[400 | 500, ArrayBuffer | null]>
): OgFont[] | undefined {
  const fonts = entries
    .filter((e): e is [400 | 500, ArrayBuffer] => e[1] !== null)
    .map(([weight, data]) => ({ name: "Outfit", data, weight, style: "normal" as const }));
  return fonts.length ? fonts : undefined;
}
