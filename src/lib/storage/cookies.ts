export function getCookieValue(
  cookies: string,
  name: string,
): string | null {
  const prefix = `${name}=`

  const cookie = cookies
    .split(';')
    .map((value) => value.trim())
    .find((value) => value.startsWith(prefix))

  return cookie
    ? cookie.slice(prefix.length)
    : null
}

export function setCookie(
  name: string,
  value: string,
  maxAge: number,
): void {
  if (typeof document === 'undefined') {
    return
  }

  const secure =
    window.location.protocol === 'https:'
      ? '; Secure'
      : ''

  document.cookie =
    `${name}=${encodeURIComponent(value)}` +
    '; Path=/' +
    `; Max-Age=${maxAge}` +
    '; SameSite=Lax' +
    secure
}