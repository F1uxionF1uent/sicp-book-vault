// Preserve technical identifiers, English versions and literal URLs in mixed prose.
export function persianNumbers(text: string): string {
  return text.replace(
    /https?:\/\/[^\s]+|[A-Za-z][\w.^+-]*(?:[ \t]+[0-9]+(?:\.[0-9]+)*)?|[0-9]+[A-Za-z][\w.-]*|[0-9]+(?:\.[0-9]+)?/g,
    (token) => /^[0-9.]+$/.test(token)
      ? token.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]).replace(".", "٫")
      : token,
  )
}
