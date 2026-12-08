// The calls the page makes to the app's API, with plain fetch. Each one is described in openapi.yaml,
// except GET /api/recommendations.
import type { NewOrder, Order } from './orders';
import type { Role } from './users';

export type Me = { name: string; email: string; role: Role };
export type OrdersPage = { items: Order[]; next: number | null };
export type Recommendation = { slug: string; title: string; reason: string | null };

async function json<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`${response.status} from ${response.url}`);
  return response.json() as Promise<T>;
}

export const getMe = () => fetch('/api/me').then((r) => json<Me>(r));

export const getOrders = (cursor = 0) =>
  fetch(cursor ? `/api/orders?cursor=${cursor}` : '/api/orders').then((r) => json<OrdersPage>(r));

export const saveOrder = (order: NewOrder) =>
  fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(order),
  }).then((r) => json<Order>(r));

export const getRecommendations = () => fetch('/api/recommendations').then((r) => json<Recommendation[]>(r));
