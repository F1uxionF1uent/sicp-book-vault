import type { QuartzComponent } from "./types"
import { navigationLabel } from "../util/navigationLabel"
import { resolveRelative } from "../util/path"

const CourseContext: QuartzComponent = ({ fileData, allFiles }) => {
  const meta = fileData.frontmatter
  const prerequisites = meta?.prerequisites ?? meta?.prereq_theory
  if (!meta || !Array.isArray(prerequisites) || !fileData.slug) return null
  const references = new Set(prerequisites.map(ref => String(ref).replace(/^\[\[|\]\]$/g, "")))
  const required = allFiles.filter(page => {
    const filename = page.relativePath?.split("/").at(-1)?.replace(/\.md$/, "")
    return filename && (references.has(filename) || references.has(page.relativePath!.replace(/\.md$/, "")))
  }).sort((a, b) => (a.slug ?? "").localeCompare(b.slug ?? "", "fa", { numeric: true }))
  return <details class="course-prerequisites">
    <summary>پیش‌نیازهای این صفحه</summary>
    <ul>{required.map(page => <li key={page.slug}>
      <a class="internal" href={resolveRelative(fileData.slug!, page.slug!)}>
        {navigationLabel(page.frontmatter!.title).primary}</a>
    </li>)}</ul>
    {typeof meta.prereq_tech === "string" && <p><strong>ابزار تمرین</strong> · {meta.prereq_tech}</p>}
  </details>
}
export default CourseContext
