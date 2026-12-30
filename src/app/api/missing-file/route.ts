// Real 404 for root files that do not exist (/foo.txt, /wp-login.php). See the
// afterFiles rewrite in next.config.ts.
export function GET() {
  return new Response('404: no existe', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
