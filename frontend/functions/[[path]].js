// This handles all requests through the TanStack Start SSR server
export async function onRequest(context) {
  // Import the server handler from the built server
  const server = await import('../dist/server/server.js');
  
  // Use the fetch handler from the server
  return server.default.fetch(context.request, context.env, context);
}
