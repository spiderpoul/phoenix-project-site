const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function sitePath(url) {
  if (!basePath || typeof url !== 'string' || !/^\/(?!\/)/.test(url)) {
    return url;
  }

  return basePath + url;
}
