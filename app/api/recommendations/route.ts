// GET /api/recommendations: products picked for the visitor. On purpose it has no contract in openapi.yaml;
// recordings/recommendations.json holds answers recorded from it.
export const dynamic = 'force-dynamic';

const picks = [
  { slug: 'copper-kettle', title: 'Copper Kettle', reason: 'Goes with your mug' },
  { slug: 'linen-apron', title: 'Linen Apron', reason: null },
];

export async function GET() {
  return Response.json(picks);
}
