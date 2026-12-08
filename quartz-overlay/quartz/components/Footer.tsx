import site from "../../site-runtime.json"
import { createHash } from "node:crypto"
import type { QuartzComponent, QuartzComponentConstructor } from "./types"
import style from "./styles/footer.scss"

export default ((opts?: { links: Record<string, string> }) => {
  const Footer: QuartzComponent = ({ fileData, cfg }) => {
    const id = createHash("sha256").update(fileData.slug ?? "index").digest("hex").slice(0, 16)
    const root = new URL("https://" + cfg.baseUrl).pathname.replace(/\/$/, "")
    const sourcePath = fileData.slug !== site.review && !(site.generatedHome && fileData.slug === "index") && fileData.filePath && fileData.relativePath
    const revision = site.revision
    const repository = opts?.links.GitHub
    const sourceUrl = repository && sourcePath
      ? `${repository}/blob/${revision}/content/${sourcePath.split("/").map(encodeURIComponent).join("/")}`
      : undefined
    return <footer><ul>
      <li><a class="internal" href={root + "/" + site.review + "?step=" + id}>بازبینی این صفحه</a></li>
      {sourceUrl && <li><a class="page-source" href={sourceUrl}>منبع این صفحه در GitHub</a></li>}
      {sourceUrl && <li><a href={sourceUrl.replace("/blob/", "/commits/")}>تاریخچهٔ این سند</a></li>}
      {Object.entries(opts?.links ?? {}).map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
    </ul></footer>
  }
  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
