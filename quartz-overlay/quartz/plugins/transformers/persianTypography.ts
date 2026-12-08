import { navigationLabel } from "../../util/navigationLabel"
import { visit, SKIP } from "unist-util-visit"
import { Root } from "hast"
import { QuartzTransformerPlugin } from "../types"
import { persianNumbers } from "../../util/persianNumbers"

function latinNumbers(text: string): string {
  return text
    .replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/(?<=\d)٫(?=\d)/g, ".")
}

export const PersianTypography: QuartzTransformerPlugin = () => ({
  name: "PersianTypography",
  htmlPlugins() {
    return [() => (tree: Root, file) => {
      const meta = file.data.frontmatter
      if (meta?.lang ? !meta.lang.startsWith("fa") : !/\p{Script=Arabic}/u.test(meta?.title ?? "")) return
      if (meta?.title) meta.title = persianNumbers(navigationLabel(meta.title).primary)
      for (const item of file.data.toc ?? []) item.text = persianNumbers(item.text)
      visit(tree, (node) => {
        if (node.type === "element") {
          const classes = node.properties.className
          if (["pre", "code", "svg", "math", "script", "style", "kbd"].includes(node.tagName)
            || String(classes).includes("katex") || node.properties.lang === "en") return SKIP
        }
        if (node.type === "text") node.value = latinNumbers(node.value)
      })
    }]
  },
})
