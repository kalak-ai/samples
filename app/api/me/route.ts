import { currentUser } from '../../../lib/session';

// GET /api/me: the signed-in person, with their role (see openapi.yaml).
export async function GET() {
  const user = await currentUser();
  if (!user) return Response.json({ error: 'Not signed in' }, { status: 401 });
  return Response.json({ name: user.name, email: user.email, role: user.role });
}
