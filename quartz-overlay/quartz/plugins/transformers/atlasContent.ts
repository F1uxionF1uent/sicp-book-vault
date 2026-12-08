import { Element, Root, RootContent } from "hast"
import type { Root as MdRoot } from "mdast"
import path from "node:path"
function toString(node: RootContent): string {
  if (node.type === "text") return node.value
  return "children" in node ? node.children.map(toString).join("") : ""
}
import { visit } from "unist-util-visit"
import { navigationLabel } from "../../util/navigationLabel"
import { QuartzTransformerPlugin } from "../types"

function foldMap(tree: Root) {
  const content: RootContent[] = []
  const branches: Element[] = []
  for (const node of tree.children) {
    if (node.type === "element" && /^h[1-4]$/.test(node.tagName)) {
      const depth = Number(node.tagName[1])
      if (depth <= 2) branches.length = 0
      else {
        branches.length = Math.min(branches.length, depth - 3)
        const { primary, number } = navigationLabel(toString(node).trim())
        const summary: Element = { type: "element", tagName: "summary", properties: {}, children: [
          { type: "text", value: number ? number + " · " + primary : primary },
        ] }
        const branch: Element = { type: "element", tagName: "details",
          properties: { className: ["map-branch"], id: node.properties.id }, children: [summary] }
        const siblings = branches.at(-1)?.children ?? content
        siblings.push(branch)
        branches.push(branch)
        continue
      }
    }
    const parent = branches.at(-1)
    if (parent && node.type !== "doctype") parent.children.push(node)
    else content.push(node)
  }
  tree.children = content
}

export const AtlasContent: QuartzTransformerPlugin = () => ({
  name: "AtlasContent",
  markdownPlugins() {
    return [() => (tree: MdRoot, file) => {
      // Quartz resolves shortest links from the vault root. Keep source Markdown portable.
      visit(tree, "image", img => {
        if (file.data.relativePath && /^\.{1,2}\//.test(img.url)) {
          img.url = path.posix.join(path.posix.dirname(file.data.relativePath), img.url)
        }
      })
    }]
  },
  htmlPlugins() {
    return [() => (tree: Root, file) => {
      const meta = file.data.frontmatter
      visit(tree, "element", node => {
        if (node.tagName !== "p" || node.children.length !== 1) return
        const img = node.children[0]
        if (img.type !== "element" || img.tagName !== "img" || !img.properties.title) return
        const caption = String(img.properties.title)
        delete img.properties.title
        node.tagName = "figure"
        node.properties.className = ["lesson-figure"]
        node.children.push({ type: "element", tagName: "figcaption", properties: {},
          children: [{ type: "text", value: caption }] })
      })
      if (file.data.slug !== "index") {
        let count = 0
        visit(tree, "element", node => {
          if (node.tagName !== "figure" || !String(node.properties.className).includes("lesson-figure")) return
          const caption = node.children.find((n): n is Element => n.type === "element" && n.tagName === "figcaption")
          if (caption && count++ === 0) caption.properties.id = "lesson-figure"
        })
      }
      if (meta?.layout === "course-map") foldMap(tree)
      let block = 0
      visit(tree, "element", node => {
        if (["p", "li", "tr", "pre", "figure", "blockquote", "summary"].includes(node.tagName)
          || String(node.properties.className).split(",").some(c => ["katex", "mermaid"].includes(c))) {
          node.properties.id ??= "reading-unit-" + ++block
        }
      })
    }]
  },
})
