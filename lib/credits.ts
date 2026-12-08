/**
 * Photo credits, shown on /privacy.
 *
 * Unsplash and Pexels do not require attribution, but a site that puts
 * strangers' faces on its homepage should name the photographer anyway. Fill
 * one entry per raw photo dropped into public/people/raw or
 * public/scenes/raw; the credits block on /privacy renders itself from this
 * list and disappears entirely while the list is empty.
 */

export type PhotoCredit = {
  /** The id the photo was saved under, e.g. "priya" or "warehouse". */
  id: string;
  photographer: string;
  source: "Unsplash" | "Pexels";
  /** Link to the photo's page, not the file. */
  url: string;
};

export const PHOTO_CREDITS: PhotoCredit[] = [];
