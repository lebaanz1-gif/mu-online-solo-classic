const RELEASE_DATA_URL =
  'https://github.com/lebaanz1-gif/mu-online-solo-classic/releases/download/game-assets/shell_login.data';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Chặn riêng request /shell_login.data (bỏ qua query ?t=login116)
    if (url.pathname === '/shell_login.data') {
      const upstream = await fetch(RELEASE_DATA_URL, {
        redirect: 'follow',
      });

      const headers = new Headers(upstream.headers);
      headers.set('Access-Control-Allow-Origin', '*');
      headers.set('Cache-Control', 'public, max-age=86400');

      return new Response(upstream.body, {
        status: upstream.status,
        headers,
      });
    }

    // Mọi file khác (index.html, app.js, muserver.wasm...) lấy từ thư mục web/
    return env.ASSETS.fetch(request);
  },
};
