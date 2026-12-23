export const rutaActual = (url: URL) => url.pathname.replace(/\/+$/, '') || '/';
