import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import breadcrumbsStyle from "./styles/breadcrumbs.scss"
import { FullSlug, SimpleSlug, resolveRelative, simplifySlug } from "../util/path"
import { classNames } from "../util/lang"
import { navigationLabel } from "../util/navigationLabel"
import { trieFromAllFiles } from "../util/ctx"

type CrumbData = {
  displayName: string
  path: string
}

interface BreadcrumbOptions {
  /**
   * Symbol between crumbs
   */
  spacerSymbol: string
  /**
   * Name of first crumb
   */
  rootName: string
  /**
   * Whether to look up frontmatter title for folders (could cause performance problems with big vaults)
   */
  resolveFrontmatterTitle: boolean
  /**
   * Whether to display the current page in the breadcrumbs.
   */
  showCurrentPage: boolean
}

const defaultOptions: BreadcrumbOptions = {
  spacerSymbol: "❯",
  rootName: "Home",
  resolveFrontmatterTitle: true,
  showCurrentPage: true,
}

function formatCrumb(displayName: string, baseSlug: FullSlug, currentSlug: SimpleSlug): CrumbData {
  return {
    displayName: displayName.replaceAll("-", " "),
    path: resolveRelative(baseSlug, currentSlug),
  }
}

export default ((opts?: Partial<BreadcrumbOptions>) => {
  const options: BreadcrumbOptions = { ...defaultOptions, ...opts }
  const Breadcrumbs: QuartzComponent = ({
    fileData,
    allFiles,
    displayClass,
    ctx,
  }: QuartzComponentProps) => {
    const trie = (ctx.trie ??= trieFromAllFiles(allFiles))
    const slugParts = fileData.slug!.split("/")
    const pathNodes = trie.ancestryChain(slugParts)

    if (!pathNodes) {
      const slug = fileData.slug!
      return <nav class="breadcrumb-container" dir="rtl" aria-label="مسیر صفحه">
        <a class="internal" href={resolveRelative(slug, "index" as FullSlug)}>خانه</a>
        {slug.startsWith("tags/") && slug !== "tags/index" && <>
          <span aria-hidden="true">‹</span><a class="internal" href={resolveRelative(slug, "tags/index" as FullSlug)}>برچسب‌ها</a>
        </>}
      </nav>
    }

    const lang = fileData.frontmatter?.lang ?? (/\p{Script=Arabic}/u.test(fileData.frontmatter?.title ?? "") ? "fa" : "en")
    const persian = /^fa(-|$)/i.test(lang)
    const crumbs: CrumbData[] = pathNodes.map((node, idx) => {
      const crumb = formatCrumb(persian ? navigationLabel(node.displayName).primary : node.displayName, fileData.slug!, simplifySlug(node.slug))
      if (idx === 0) {
        crumb.displayName = persian ? "خانه" : options.rootName
      }

      // For last node (current page), set empty path
      if (idx === pathNodes.length - 1) {
        crumb.path = ""
      }

      return crumb
    })

    if (!options.showCurrentPage) {
      crumbs.pop()
    }

    return (
      <nav class={classNames(displayClass, "breadcrumb-container")} aria-label={persian ? "مسیر صفحه" : "Breadcrumbs"}>
        {crumbs.map((crumb, index) => (
          <div class="breadcrumb-element">
            <a class="internal" href={crumb.path}><bdi>{crumb.displayName}</bdi></a>
            {index !== crumbs.length - 1 && <span aria-hidden="true">{persian ? "‹" : options.spacerSymbol}</span>}
          </div>
        ))}
      </nav>
    )
  }
  Breadcrumbs.css = breadcrumbsStyle

  return Breadcrumbs
}) satisfies QuartzComponentConstructor
