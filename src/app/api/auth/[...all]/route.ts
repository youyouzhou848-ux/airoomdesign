import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

// Export the handler with error logging
const handler = toNextJsHandler(auth);

export const { GET, POST } = {
  GET: async (req: Request, context: any) => {
    try {
      console.log('[Auth API] GET request:', {
        url: req.url,
        headers: Object.fromEntries(req.headers.entries()),
      });
      return await handler.GET(req, context);
    } catch (error) {
      console.error('[Auth API] GET error:', error);
      return new Response(
        JSON.stringify({
          error: 'Authentication error',
          message: error instanceof Error ? error.message : 'Unknown error',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  },
  POST: async (req: Request, context: any) => {
    try {
      console.log('[Auth API] POST request:', {
        url: req.url,
        headers: Object.fromEntries(req.headers.entries()),
      });
      return await handler.POST(req, context);
    } catch (error) {
      console.error('[Auth API] POST error:', error);
      return new Response(
        JSON.stringify({
          error: 'Authentication error',
          message: error instanceof Error ? error.message : 'Unknown error',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  },
};
