import { ask } from './ask';

/** Runs only for the paths under run_worker_first in wrangler.jsonc. Cloudflare serves every other file by itself. */
export default {
  fetch(request, env) {
    return new URL(request.url).pathname.startsWith('/api/') ? ask(request, env) : video(request, env);
  },
};

/**
 * Cloudflare always sends a static file whole, but Safari asks for videos in parts and stops playing without them.
 * This sends the part it asked for.
 */
async function video(request, env) {
  const whole = await env.ASSETS.fetch(request);
  if (whole.status !== 200) return whole;

  const headers = new Headers(whole.headers);
  headers.set('Accept-Ranges', 'bytes');
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '');
  const newerFile = request.headers.has('If-Range') && request.headers.get('If-Range') !== headers.get('ETag');
  if (request.method !== 'GET' || !range || (!range[1] && !range[2]) || newerFile) return new Response(whole.body, { headers });

  const file = await whole.arrayBuffer();
  const size = file.byteLength;
  // "bytes=5-9" is from 5 to 9, "bytes=5-" is from 5 to the end, "bytes=-5" is the last 5.
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  headers.delete('Content-Length');
  if (start > end) {
    headers.set('Content-Range', `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  return new Response(file.slice(start, end + 1), { status: 206, headers });
}
