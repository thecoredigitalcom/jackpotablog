// Canonical host + HTTPS redirect, clean page URLs, then serve the static site.

// Query parameters that only carry tracking info. They are kept as-is; any other
// parameter on a page URL is dropped with a 301 so every page has one URL.
// (The blogs.jackpota.com proxy copies unknown parameters into the canonical tag.)
const TRACKING = /^(utm_[a-z_]+|gclid|gbraid|wbraid|fbclid|msclkid|ttclid|twclid|li_fat_id|mc_cid|mc_eid|_gl|_ga)$/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.jackpota.blog' || (url.protocol === 'http:' && url.hostname === 'jackpota.blog')) {
      url.hostname = 'jackpota.blog';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Page URLs only: no file extension, not Cloudflare's own paths.
    const isPage = !/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.startsWith('/cdn-cgi/');
    if (url.search && isPage && (request.method === 'GET' || request.method === 'HEAD')) {
      const kept = new URLSearchParams();
      let dropped = false;
      for (const [k, v] of url.searchParams) {
        if (TRACKING.test(k)) kept.append(k, v);
        else dropped = true;
      }
      if (dropped) {
        const qs = kept.toString();
        // Relative Location so the redirect stays on whichever host served it.
        return new Response(null, {
          status: 301,
          headers: { Location: url.pathname + (qs ? `?${qs}` : ''), 'Cache-Control': 'public, max-age=3600' },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
