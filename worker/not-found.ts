// Cloudflare serves the files of the build and answers an unknown address with 404.html. Only a request for
// a file that is not there reaches this code. Without it a missing file under /assets/ would get 404.html
// with the caching of that folder, and a browser would keep that answer for a year.
export default {
  fetch: () => new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } }),
}
