export type ViewerSurface = "browser" | "frame" | "notice";

/**
 * Picks how this client shows a diagram. Web clients keep the sandboxed iframe. Native clients
 * use Paseo's HtmlFrame when the app provides it (Paseo 0.20.0 and later), and older apps show the
 * notice instead.
 */
export function selectViewerSurface(platform: string, hasHtmlFrame: boolean): ViewerSurface {
  if (platform === "web") return "browser";
  return hasHtmlFrame ? "frame" : "notice";
}
