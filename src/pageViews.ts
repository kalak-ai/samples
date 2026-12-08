// Counts a page view with an outside service: a call from the page to another host.
export const PAGE_VIEW_URL = "https://example.com/collect";

export function countPageView(path: string) {
  fetch(`${PAGE_VIEW_URL}?page=${encodeURIComponent(path)}`, { mode: "no-cors", keepalive: true }).catch(() => {
    // The count is best effort; the page works without it.
  });
}
