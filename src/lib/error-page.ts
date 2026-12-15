// Last-resort page for when the app itself cannot render, so it can't use the i18n copy or components.
const text = {
  fr: {
    lang: "fr-MA",
    dir: "ltr",
    title: "Cette page n’a pas pu s’afficher.",
    body: "Un problème est survenu de notre côté. Réessayez, ou revenez à l’accueil.",
    retry: "Réessayer",
    home: "Retour à l’accueil",
    homeHref: "/",
  },
  ar: {
    lang: "ar-MA",
    dir: "rtl",
    title: "تعذر عرض هذه الصفحة.",
    body: "حدث خلل من جهتنا. أعيدوا المحاولة أو عودوا إلى الرئيسية.",
    retry: "إعادة المحاولة",
    home: "العودة إلى الرئيسية",
    homeHref: "/ar",
  },
};

export function renderErrorPage(url = "/"): string {
  const { pathname } = new URL(url, "http://localhost");
  const t = pathname === "/ar" || pathname.startsWith("/ar/") ? text.ar : text.fr;
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
  <head>
    <meta charset="utf-8" />
    <title>${t.title} | All Services Pro</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 17px/1.6 Manrope, Cairo, system-ui, -apple-system, sans-serif; background: #fcfaf6; color: #05213f; display: grid; place-items: center; min-height: 100vh; margin: 0; }
      .card { max-width: 32rem; padding: 2rem; text-align: center; }
      h1 { font-size: 2rem; line-height: 1.25; margin: 1.5rem 0 0.5rem; }
      p { margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.8rem 1.5rem; border-radius: 999px; font: inherit; font-weight: 700; cursor: pointer; text-decoration: none; color: inherit; border: 1px solid transparent; }
      .primary { background: #f68b14; }
      .secondary { background: #fff; border-color: #c3ccd8; }
    </style>
  </head>
  <body>
    <main class="card">
      <svg viewBox="0 0 64 64" width="120" fill="none" stroke="#155fdf" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22.3 58.8A28.5 28.5 0 1 1 54.5 49.5" stroke-width="4" />
        <path d="M21 32 30 41 45 22" stroke-width="6" />
      </svg>
      <h1>${t.title}</h1>
      <p>${t.body}</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">${t.retry}</button>
        <a class="secondary" href="${t.homeHref}">${t.home}</a>
      </div>
    </main>
  </body>
</html>`;
}
