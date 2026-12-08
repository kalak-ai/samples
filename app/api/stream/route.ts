// GET /api/stream: a live stream (server-sent events) that sends the number of visitors every second.
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const encoder = new TextEncoder();
  let timer: ReturnType<typeof setInterval> | undefined;
  const body = new ReadableStream({
    start(controller) {
      let tick = 0;
      const send = () => {
        tick += 1;
        const visitors = 20 + ((tick * 7) % 13);
        controller.enqueue(encoder.encode(`id: ${tick}\ndata: ${JSON.stringify({ tick, visitors })}\n\n`));
      };
      send();
      timer = setInterval(send, 1000);
      request.signal.addEventListener('abort', () => {
        clearInterval(timer);
        try {
          controller.close();
        } catch {
          // already closed
        }
      });
    },
    cancel() {
      clearInterval(timer);
    },
  });
  return new Response(body, {
    headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-cache, no-transform', connection: 'keep-alive' },
  });
}
