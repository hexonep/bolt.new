export const canonicalUrl = (path: string) => {
  const base = window.location.origin
  return `${base}${path}`
}
