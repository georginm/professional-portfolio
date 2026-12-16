export function getCookieValue(
  cookies: string,
  name: string,
): string | null {
  const prefix = `${name}=`

  const cookie = cookies
    .split(';')
    .map((value) => value.trim())
    .find((value) => value.startsWith(prefix))

  if (!cookie) {
    return null
  }

  try {
    return decodeURIComponent(
      cookie.slice(prefix.length),
    )
  } catch {
    return null
  }
}

export function setCookie(
  name: string,
  value: string,
  maxAge: number,
): void {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return
  }

  const secure =
    window.location.protocol === 'https:'
      ? '; Secure'
      : ''

  try {
    document.cookie =
      `${name}=${encodeURIComponent(value)}` +
      '; Path=/' +
      `; Max-Age=${maxAge}` +
      '; SameSite=Lax' +
      secure
  } catch {
    // Navigation must remain available if cookies are blocked.
  }
}