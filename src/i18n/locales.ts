export type Locale = 'en' | 'zh';

export const locales: Locale[] = ['en', 'zh'];
export const languageTag = { en: 'en', zh: 'zh-CN' } as const;

/** Paths passed here are site-relative; apply withBase only at the rendering boundary. */
export function localizedPath(path: string, locale: Locale): string {
  const relative = `/${path.replace(/^\//, '')}`.replace(/^\/zh(?=\/|$)/, '') || '/';
  if (/^\/404(?:\.html|\/)?$/.test(relative)) return locale === 'zh' ? '/zh/404/' : '/404.html';
  return locale === 'zh' ? `/zh${relative}` : relative;
}

/** Strip only a complete base-path segment, so /lab never matches /laboratory. */
export function pagePath(pathname: string, base = '/'): string {
  const prefix = base.replace(/\/$/, '');
  const path =
    prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))
      ? pathname.slice(prefix.length) || '/'
      : pathname;
  return localizedPath(path, 'en');
}

export function displayName(name: string, locale: Locale): string {
  const parts = name.match(/^(.+?)\s+\(([^)]+)\)$/);
  return locale === 'zh' && parts ? `${parts[2]} (${parts[1]})` : name;
}
