import { Root } from "hast"
import { htmlToJsx } from "../../util/jsx"
import { trieFromAllFiles } from "../../util/ctx"
import { resolveRelative } from "../../util/path"
import { persianNumbers } from "../../util/persianNumbers"
import { navigationLabel } from "../../util/navigationLabel"
import type { QuartzComponent, QuartzComponentConstructor } from "../types"
import type { SortFn } from "../PageList"

export default ((opts?: { sort?: SortFn; showSubfolders?: boolean; showFolderCount?: boolean }) => {
  const FolderContent: QuartzComponent = (props) => {
    const { ctx, fileData, allFiles, tree } = props
    const slug = fileData.slug!
    const trie = ctx.trie ??= trieFromAllFiles(allFiles)
    const folder = trie.findNode(slug.split("/"))
    if (!folder) return null
    type DirectoryNode = typeof folder
    const compare = opts?.sort
    const children = (parent: DirectoryNode) => parent.children
      .filter(node => !node.isFolder || opts?.showSubfolders !== false)
      .sort((a, b) => compare ? compare(a.data ?? { slug: a.slug }, b.data ?? { slug: b.slug }) :
        a.slugSegment.localeCompare(b.slugSegment, "fa", { numeric: true }))
    const pages = children(folder)

    function renderEntries(nodes: DirectoryNode[]) {
      return <ul class="directory-entries">{nodes.map(node => {
        const label = navigationLabel(node.displayName)

        const sequence = node.slugSegment.match(/^([0-9۰-۹]+)---/)?.[1]
        const caption = <>
          <span class="directory-sequence" aria-hidden="true">{label.number || (sequence ? persianNumbers(sequence) : "·")}</span>
          <span class="directory-name" dir="auto">{label.primary}</span>
          <span class="directory-arrow" aria-hidden="true">‹</span>
        </>
        return <li key={node.slug}>{node.isFolder
          ? <details><summary class="directory-link">{caption}</summary>{renderEntries(children(node))}</details>
          : <a href={resolveRelative(slug, node.slug)} class="internal directory-link">{caption}</a>}
        </li>
      })}</ul>
    }
    return <section class="folder-directory popover-hint">
      {(tree as Root).children.length > 0 && <article>{htmlToJsx(fileData.filePath!, tree)}</article>}
      {opts?.showFolderCount !== false && <p class="directory-count">{pages.length.toLocaleString("fa-IR")} مدخل</p>}
      {renderEntries(pages)}
    </section>
  }
  return FolderContent
}) satisfies QuartzComponentConstructor
