// Text from the shop's content system (a stand-in, stand-ins/content.mjs), read on the server.
export const contentUrl = process.env.CONTENT_URL ?? 'http://localhost:3020';

export type Story = { id: string; title: string; summary?: string };

export async function getStories(): Promise<Story[] | null> {
  try {
    const response = await fetch(`${contentUrl}/entries?type=story`, { cache: 'no-store' });
    if (!response.ok) return null;
    return ((await response.json()) as { items: Story[] }).items;
  } catch {
    return null;
  }
}
