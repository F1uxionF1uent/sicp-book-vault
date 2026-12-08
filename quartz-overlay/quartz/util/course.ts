import type { QuartzPluginData } from "../plugins/vfile"
import site from "../../site-runtime.json"

const collator = new Intl.Collator("fa", { numeric: true, sensitivity: "base" })
export function coursePages(files: QuartzPluginData[]) {
  const order = (p: QuartzPluginData) => typeof p.frontmatter?.order === "number" ? p.frontmatter.order : Infinity
  return files.filter(p => p.filePath && p.slug && p.slug !== site.review)
    .sort((a, b) => Number(b.slug === "index") - Number(a.slug === "index")
      || order(a) - order(b)
      || collator.compare(a.slug!.replace(/\/index$/, ""), b.slug!.replace(/\/index$/, "")))
}
