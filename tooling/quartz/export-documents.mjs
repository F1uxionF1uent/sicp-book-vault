import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"

export async function exportDocuments({ build, repo, out, base, contents, pathFor, title }) {
  const require = createRequire(path.join(build, "package.json"))
  const { unified } = await import(pathToFileURL(require.resolve("unified")))
  const { default: remarkParse } = await import(pathToFileURL(require.resolve("remark-parse")))
  const parser = unified().use(remarkParse)
  const index = ["# " + title, "",
    "[متن کامل ویکی](./llms-full.txt)", ""]
  const full = []
  const files = []
  function write(name, value) {
    fs.writeFileSync(path.join(out, name), value)
    files.push(name)
  }
  fs.mkdirSync(path.join(out, "static/exports"), { recursive: true })
  for (const [slug, page] of Object.entries(contents).sort(([a], [b]) => a.localeCompare(b, "fa"))) {
    const id = createHash("sha256").update(slug).digest("hex").slice(0, 16)
    const prefix = "static/exports/" + id
    const raw = fs.readFileSync(path.join(repo, "content", page.filePath))
    const body = raw.toString("utf8").replace(/^(?:\uFEFF)?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "").trim()
    const markdown = (/^#\s/.test(body) ? body : "# " + page.title + "\n\n" + body) + "\n"
    const pageUrl = new URL(pathFor(slug), base).href
    const references = [...new Set(page.links ?? [])].map(link => {
      const target = link === "/" ? "./" : link.replace(/^\//, "")
      return new URL(target, base).href
    })
    const context = [markdown.trimEnd(), "", "نشانی صفحه", pageUrl,
      ...(references.length ? ["", "پیوندهای همین صفحه", ...references] : []), ""].join("\n")
    const code = []
    function collect(node) {
      if (node.type === "code") code.push({ language: node.lang ?? null, code: node.value })
      else node.children?.forEach(collect)
    }
    collect(parser.parse(body))
    write(prefix + ".raw.md", raw)
    write(prefix + ".md", markdown)
    write(prefix + ".llm.txt", context)
    write(prefix + ".code.json", JSON.stringify({ title: page.title, url: pageUrl, blocks: code }, null, 2) + "\n")
    write(prefix + ".txt", page.title + "\n\n" + (page.content ?? "") + "\n")
    index.push("- [" + page.title.replace(/[\[\]]/g, "") + "](" + new URL(prefix + ".llm.txt", base).href + ")")
    full.push(context)
  }
  write("llms.txt", index.join("\n") + "\n")
  write("llms-full.txt", full.join("\n---\n\n"))
  return files
}
