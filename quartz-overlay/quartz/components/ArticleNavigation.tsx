import { coursePages } from "../util/course"
import { resolveRelative } from "../util/path"
import { navigationLabel } from "../util/navigationLabel"
import type { QuartzComponent } from "./types"

export default function ArticleNavigation(position: "top" | "bottom"): QuartzComponent {
  return ({ fileData, allFiles }) => {
    const slug = fileData.slug
    if (!slug) return null
    const pages = coursePages(allFiles)
    const index = pages.findIndex(page => page.slug === slug)
    if (index < 0) return null
    const neighbors = [
      { page: pages[index - 1], rel: "prev", label: "قبلی", arrow: "→" },
      { page: pages[index + 1], rel: "next", label: "بعدی", arrow: "←" },
    ]
    return <>{position === "top" && <p class="course-position">
      گام {(index + 1).toLocaleString("fa-IR")} از {pages.length.toLocaleString("fa-IR")}
      {typeof fileData.frontmatter?.week === "string" && <> · {fileData.frontmatter.week}</>}
    </p>}<nav class={'article-neighbors article-neighbors-' + position} dir="rtl"
      aria-label={position === "top" ? "مسیر مطالعه، بالای متن" : "مسیر مطالعه، پایین متن"}
      data-course-step={index + 1} data-course-total={pages.length}>
      {neighbors.map(({ page, rel, label, arrow }) => {
        if (!page?.slug) return null
        const title = navigationLabel(page.frontmatter?.title ?? page.slug).primary
        return <a key={rel} class="internal" rel={rel} href={resolveRelative(slug, page.slug)}
          aria-label={label + "، " + title} title={title}>
          <span class="neighbor-action"><i aria-hidden="true">{arrow}</i> {label}</span>
          <bdi>{title}</bdi>
        </a>
      })}
    </nav></>
  }
}
