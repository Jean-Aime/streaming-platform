export async function onRequest(context) {
  const server = await import('../_worker.js/server.js');
  return server.default.fetch(context.request, context.env, context);
}