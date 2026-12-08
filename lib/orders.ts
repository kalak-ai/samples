// The orders, kept in the server's memory. They start from the same six every time the app starts.
export type Order = { id: number; name: string; email: string | null; total: number; status: 'open' | 'sent' };
export type NewOrder = { name: string; email?: string | null; total: number };

export const pageSize = 3;

const seed: Order[] = [
  { id: 1, name: 'Ceramic Mug, set of two', email: 'ada@example.test', total: 36, status: 'sent' },
  { id: 2, name: 'Linen Apron', email: 'grace@example.test', total: 32, status: 'open' },
  { id: 3, name: 'Oak Cutting Board', email: null, total: 45, status: 'open' },
  { id: 4, name: 'Copper Kettle', email: 'alan@example.test', total: 60, status: 'sent' },
  { id: 5, name: 'Ceramic Mug', email: 'edsger@example.test', total: 18, status: 'open' },
  { id: 6, name: 'Linen Apron, set of three', email: 'barbara@example.test', total: 96, status: 'open' },
];

const store = globalThis as unknown as { sampleShopOrders?: Order[] };
const orders = () => (store.sampleShopOrders ??= seed.map((o) => ({ ...o })));

// One page of orders, newest saved first. `cursor` is how many orders to skip.
export function listOrders(cursor = 0) {
  const all = orders();
  const items = all.slice(cursor, cursor + pageSize);
  const next = cursor + pageSize < all.length ? cursor + pageSize : null;
  return { items, next };
}

// Checks a new order; answers the problem in words, or null when it is fine.
export function problemWith(input: Partial<NewOrder>): string | null {
  if (typeof input.name !== 'string' || input.name.trim() === '') return 'An order needs a name.';
  if (typeof input.total !== 'number' || !(input.total > 0)) return 'An order needs a total above 0.';
  return null;
}

export function addOrder(input: NewOrder): Order {
  const all = orders();
  const order: Order = {
    id: Math.max(0, ...all.map((o) => o.id)) + 1,
    name: input.name.trim(),
    email: input.email ?? null,
    total: input.total,
    status: 'open',
  };
  all.unshift(order);
  return order;
}

export function resetOrders() {
  store.sampleShopOrders = undefined;
}
