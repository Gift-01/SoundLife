/** Cached so that pages stay static while the year still updates on its own. */
export async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
