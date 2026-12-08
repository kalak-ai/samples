import { NextResponse, type NextRequest } from 'next/server';

// One line in the server's log for each request the app answers.
export function proxy(request: NextRequest) {
  console.log(`[server] ${request.method} ${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
