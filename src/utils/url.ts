export function getBasePath(rawBase?: string): string {
  const envBase =
    rawBase ??
    (typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined' &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/');

  const trimmed = envBase.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }

  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(targetPath: string, rawBase?: string): string {
  if (!targetPath || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(targetPath)) {
    return targetPath;
  }

  const base = getBasePath(rawBase);
  const normalizedTarget = targetPath.startsWith('/')
    ? targetPath
    : `/${targetPath}`;

  if (base === '/') {
    return normalizedTarget;
  }

  if (normalizedTarget.startsWith(base)) {
    return normalizedTarget;
  }

  return `${base}${normalizedTarget.slice(1)}`;
}
