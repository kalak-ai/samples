import { addOrder, listOrders, problemWith, type NewOrder } from '../../../lib/orders';
import { currentUser } from '../../../lib/session';

const notSignedIn = () => Response.json({ error: 'Not signed in' }, { status: 401 });

// GET /api/orders?cursor=n: a page of three orders, and where the next page starts (see openapi.yaml).
export async function GET(request: Request) {
  if (!(await currentUser())) return notSignedIn();
  const cursor = Number(new URL(request.url).searchParams.get('cursor') ?? 0) || 0;
  return Response.json(listOrders(cursor));
}

// POST /api/orders: saves a new order.
export async function POST(request: Request) {
  if (!(await currentUser())) return notSignedIn();
  const input = (await request.json().catch(() => ({}))) as Partial<NewOrder>;
  const problem = problemWith(input);
  if (problem) return Response.json({ error: problem }, { status: 400 });
  return Response.json(addOrder(input as NewOrder), { status: 201 });
}
