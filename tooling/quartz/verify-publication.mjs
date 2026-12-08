import { exportDocuments } from "./export-documents.mjs"
import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const repo = fileURLToPath(new URL("../../", import.meta.url))
const build = path.join(repo, ".quartz-build")
const out = path.join(build, "public")
const require = createRequire(path.join(build, "package.json"))
const { parse } = require("parse5")
const site = JSON.parse(fs.readFileSync(path.join(build, "site-runtime.json"), "utf8"))
const base = new URL((site.baseUrl.startsWith("localhost") ? "http://" : "https://") + site.baseUrl + "/")
const read = f => fs.readFileSync(f, "utf8")
const digest = value => createHash("sha256").update(value).digest("hex")
const writeJSON = (f, data) => fs.writeFileSync(path.join(out, "static", f), JSON.stringify(data))
function files(dir, relative = "") {
  return fs.readdirSync(path.join(dir, relative), { withFileTypes: true }).flatMap(f => {
    const name = path.posix.join(relative, f.name)
    return f.isDirectory() ? files(dir, name) : [name]
  }).sort()
}
const attr = (n, name) => n?.attrs?.find(a => a.name === name)?.value ?? ""
const has = (n, name) => attr(n, "class").split(/\s+/).includes(name)
function* walk(n) {
  if (!n) return
  yield n
  for (const c of n.childNodes ?? []) yield* walk(c)
}
const text = (n) => {
  if (!n || n.tagName === "svg" || attr(n, "aria-hidden") === "true") return ""
  if (n.nodeName === "#text") return n.value
  if (n.tagName === "img") return attr(n, "alt")
  if (has(n, "katex")) {
    const tex = [...walk(n)].find(c => c.tagName === "annotation")
    if (tex) return text(tex)
  }
  return (n.childNodes ?? []).map(text).join("")
}
const plain = n => text(n).replace(/\s+/g, " ").trim()
const pathFor = slug => slug === "index" ? "./" : slug.endsWith("/index") ? slug.slice(0, -5) : slug
function inspectArticle(article) {
  const rows = []
  let section = "آغاز صفحه", anchor = ""
  const excerpt = n => plain(n).slice(0, 165)
  function visit(n) {
    const tag = n.tagName
    const here = attr(n, "id") || anchor
    if (/^h[1-6]$/.test(tag) || tag === "summary") {
      section = plain(n); anchor = attr(n, "id") || (tag === "summary" ? attr(n.parentNode, "id") : "")
      rows.push(["عنوان", section, anchor, section])
    } else if (tag === "figure" && [...walk(n)].some(e => e.tagName === "img")) {
      const elements = [...walk(n)]
      const img = elements.find(e => e.tagName === "img")
      const caption = plain(elements.find(e => e.tagName === "figcaption"))
      rows.push(["تصویر و کارکرد آن", section, here, attr(img, "alt") + " · " + caption])
      return
    } else if (tag === "pre" || has(n, "mermaid") || has(n, "katex-display")) {
      const kind = has(n, "katex-display") ? "رابطهٔ ریاضی" : [...walk(n)].some(x => has(x, "mermaid")) ? "نمودار" : "کد"
      rows.push([kind, section, here, excerpt(n)])
      return
    } else if (tag === "tr" || tag === "p" || tag === "li" || tag === "blockquote") {
      const nested = (n.childNodes ?? []).some(x => ["p", "ul", "ol", "figure", "pre"].includes(x.tagName))
      const direct = nested ? (n.childNodes ?? []).filter(c => !["ul", "ol", "p", "figure", "pre"].includes(c.tagName)).map(plain).join(" ").trim() : excerpt(n)
      if (direct) {
        const kind = tag === "tr" ? "ردیف جدول" : /تمرین|خودآزمایی/.test(section + direct.slice(0, 18)) ? "تمرین و سنجش" :
          /مثال|نمونه/.test(section) ? "گام مثال" : /مطالعه|پیوند|منابع/.test(section) ? "ارجاع و ادامه" : "متن و استدلال"
        rows.push([kind, section, here, direct.slice(0, 165)])
      }
      if (!nested) {
        for (const math of [...walk(n)].filter(c => has(c, "katex"))) {
          rows.push(["فرمول", section, attr(math, "id") || here, plain(math).slice(0, 165)])
        }
        return
      }
    }
    for (const child of n.childNodes ?? []) visit(child)
  }
  if (article) visit(article)
  return rows
}
const index = JSON.parse(read(path.join(out, "static/contentIndex.json")))
const vault = path.join(build, "content")
const contents = Object.fromEntries(Object.entries(index).filter(([, p]) =>
  p.filePath && fs.existsSync(path.join(vault, p.filePath))))
const exports = await exportDocuments({ build, repo: build, out, base, contents, pathFor, title: site.title })
const groups = new Map()
const pages = []
const mirror = []
const inventory = new Map()
const criteria = { page: [
  "عنوان و متن را با هدف صفحه تطبیق بده.",
  "جهت متن، تصاویر و کد را در موبایل بررسی کن.",
  "یک پیوند مرتبط را دنبال کن و مسیر بازگشت را بیازما.",
] }
let blocks = 0
for (const file of files(out).filter(f => f.endsWith(".html"))) {
  const slug = file.slice(0, -5)
  const nodes = [...walk(parse(read(path.join(out, file))))]
  const source = contents[slug]
  const id = digest(slug).slice(0, 16)
  const title = source?.title || plain(nodes.find(n => n.tagName === "h1")) || slug
  const authored = source && fs.existsSync(path.join(repo, "content", source.filePath))
  if (source) {
    const tools = nodes.find(n => n.attrs?.some(a => a.name === "data-doc-tools"))
    if (!tools || attr(tools, "data-notes-key") !== id) throw Error("Missing export controls in " + file)
    for (const option of [...walk(tools)].filter(n => n.tagName === "option")) {
      const url = new URL(attr(option, "value"), base)
      const name = decodeURIComponent(url.pathname.slice(base.pathname.length))
      if (!fs.existsSync(path.join(out, name))) throw Error("Missing export " + name)
    }
    const raw = fs.readFileSync(path.join(out, "static/exports", id + ".raw.md"))
    if (authored && !raw.equals(fs.readFileSync(path.join(repo, "content", source.filePath))))
      throw Error("Raw export differs from source: " + source.filePath)
    if (authored) mirror.push({ file: "content/" + source.filePath, path: pathFor(slug), sha256: digest(raw) })
  }
  const groupName = authored ? (source.filePath.includes("/") ? source.filePath.split("/")[0] : "صفحه‌های اصلی") : "صفحه‌های خودکار"
  const group = digest(groupName).slice(0, 16)
  groups.set(group, { id: group, name: groupName, purpose: "متن، نمایش و مسیرهای پیوند این بخش را بررسی کن." })
  if (!inventory.has(group)) inventory.set(group, {})
  const article = nodes.find(n => n.tagName === "article")
  const rows = inspectArticle(article)
  inventory.get(group)[id] = rows
  blocks += rows.length
  const seq = nodes.find(n => n.tagName === "nav" && attr(n, "data-course-step"))
  const step = seq ? Number(attr(seq, "data-course-step")) : Number.MAX_SAFE_INTEGER
  const revision = digest(JSON.stringify([title, rows, fs.readFileSync(path.join(out, file), "utf8")])).slice(0, 16)
  pages.push({ id, title, path: pathFor(slug), group, role: "page", revision, step })
}
pages.sort((a, b) => a.step - b.step || a.path.localeCompare(b.path, "fa", { numeric: true }))
fs.mkdirSync(path.join(out, "static/review"), { recursive: true })
for (const [group, rows] of inventory) writeJSON("review/" + group + ".json", rows)
writeJSON("review-index.json", { groups: [...groups.values()], criteria, pages })
writeJSON("source-mirror.json", mirror)
console.log("Verified", mirror.length, "source pages,", pages.length, "HTML pages,", exports.length, "export files and", blocks, "review items.")
