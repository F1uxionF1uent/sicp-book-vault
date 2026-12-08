interface Entry {
  id: string
  previousId?: string
  path: string
  title: string
  revision: string
  group: string
  role: string
}
interface ReviewIndex {
  pages: Entry[]
  groups: { id: string; name: string; purpose: string }[]
  criteria: Record<string, string[]>
}
type Block = [kind: string, section: string, anchor: string, excerpt: string]
interface RecordState {
  revision: string
  status: "open" | "pass" | "issue"
  checks: boolean[]
  note: string
}

const memory = new Map<string, RecordState>()
const number = (n: number) => n.toLocaleString("fa-IR")

async function setupReview() {
  const root = document.querySelector<HTMLElement>("[data-review-root]")
  if (!root) return
  const get = <T extends HTMLElement>(name: string) => root.querySelector<T>("[data-" + name + "]")!
  const abort = new AbortController()
  window.addCleanup(() => abort.abort())
  const options = { signal: abort.signal }
  const requested = new URL(location.href).searchParams.get("step")
  const report = get<HTMLElement>("result")
  const message = get<HTMLElement>("review-loading")
  const prefix = "qft:review:" + document.body.dataset.basepath + ":"
  const base = new URL("./", window.location.href)
  let persistent = true
  const group = get<HTMLSelectElement>("group")
  const step = get<HTMLSelectElement>("step")
  const note = get<HTMLTextAreaElement>("note")
  const checks = get<HTMLElement>("checks")
  const blocks = get<HTMLOListElement>("blocks")
  const inventory = blocks.closest("details")!
  const loaded = new Map<string, Record<string, Block[]>>()
  async function json<T>(path: string): Promise<T> {
    const result = await fetch(new URL(path, base), { ...options, cache: "no-cache" })
    if (!result.ok) throw Error(String(result.status))
    return result.json()
  }
  function read(entry: Entry): RecordState {
    let old = memory.get(entry.id)
    try {
      const value = localStorage.getItem(prefix + entry.id) ?? (entry.previousId && localStorage.getItem(prefix + entry.previousId))
      if (value) old = JSON.parse(value)
    } catch { persistent = false }
    if (old?.revision === entry.revision && Array.isArray(old.checks)) return old
    return { revision: entry.revision, status: "open", checks: [], note: old?.note ?? "" }
  }
  try {
    const data = await json<ReviewIndex>("static/review-index.json")
    if (abort.signal.aborted) return
    const pages = data.pages
    const groupMap = new Map(data.groups.map(g => [g.id, g]))
    const states = new Map(pages.map(p => [p.id, read(p)]))
    const blank = () => pages.findIndex(e => states.get(e.id)!.status !== "pass")
    const linked = pages.findIndex(p => p.id === requested)
    let current = linked >= 0 ? linked : Math.max(0, blank())
    const link = get<HTMLAnchorElement>("open-page")
    const labels = { open: "باز", pass: "تأییدشده", issue: "نیازمند اصلاح" }
    const pageText = (p: Entry) => p.title + (states.get(p.id)!.status === "open" ? "" : " · " + labels[states.get(p.id)!.status])
    for (const g of data.groups) group.add(new Option(g.name, g.id))
    function progress() {
      const values = [...states.values()]
      const done = values.filter(s => s.status === "pass").length
      const issues = values.filter(s => s.status === "issue").length
      const percent = Math.floor(100 * done / pages.length)
      get<HTMLElement>("progress-text").textContent = number(done) + " از " + number(pages.length) + " صفحه تأیید شده · " + number(percent) + "٪ · " + number(issues) + " نیازمند اصلاح"
      root!.querySelector("progress")!.value = percent
    }
    function save(status: RecordState["status"]) {
      const e = pages[current]
      const state = { revision: e.revision, status, note: note.value,
        checks: Array.from(checks.querySelectorAll("input"), c => c.checked) }
      states.set(e.id, state)
      memory.set(e.id, state)
      try { localStorage.setItem(prefix + e.id, JSON.stringify(state)) } catch { persistent = false }
      if (!persistent) message.textContent = "ذخیرهٔ مرورگر در دسترس نیست. نتیجه‌ها فقط در این نشست می‌مانند."
      message.hidden = persistent
      step.selectedOptions[0].textContent = pageText(e)
      progress()
    }
    async function showBlocks() {
      const entry = pages[current]
      blocks.replaceChildren()
      if (!inventory.open) return
      try {
        if (!loaded.has(entry.group)) loaded.set(entry.group, await json("static/review/" + entry.group + ".json"))
        if (abort.signal.aborted || entry !== pages[current]) return
        for (const [kind, section, anchor, excerpt] of loaded.get(entry.group)![entry.id]) {
          const li = document.createElement("li")
          const a = document.createElement("a")
          a.href = link.href.split("#")[0] + (anchor ? "#" + encodeURIComponent(anchor) : "")
          a.target = "_blank"
          a.rel = "noopener"
          a.dataset.routerIgnore = ""
          a.textContent = section ? kind + " · " + section : kind
          li.append(a, document.createTextNode(" — " + excerpt))
          blocks.append(li)
        }
      } catch { if (!abort.signal.aborted) blocks.textContent = "بارگیری اجزا ممکن نشد. فهرست را ببند و دوباره باز کن." }
    }
    function select(i: number, scroll = false) {
      current = i
      const e = pages[current]
      const url = new URL(location.href)
      url.searchParams.set("step", e.id)
      history.replaceState(history.state, "", url)
      const state = states.get(e.id)!
      const groupChanged = group.value !== e.group || !step.options.length || step.dataset.group !== e.group
      group.value = e.group
      if (groupChanged) {
        step.replaceChildren()
        pages.forEach((p, j) => { if (p.group === e.group) step.add(new Option(pageText(p), String(j))) })
        step.dataset.group = e.group
      }
      step.value = String(i)
      get<HTMLElement>("current-title").textContent = number(i + 1) + " · " + e.title
      link.href = new URL(e.path, base).href
      get<HTMLElement>("purpose").textContent = groupMap.get(e.group)!.purpose
      checks.replaceChildren()
      data.criteria[e.role].forEach((text, j) => {
        const label = document.createElement("label")
        const input = document.createElement("input")
        input.type = "checkbox"
        input.checked = state.checks[j] ?? false
        label.append(input, document.createTextNode(text))
        checks.append(label)
      })
      note.value = state.note
      get<HTMLButtonElement>("prev").disabled = i === 0
      get<HTMLButtonElement>("next").disabled = i === pages.length - 1
      report.textContent = "وضعیت این صفحه · " + labels[state.status]
      inventory.open = false
      blocks.replaceChildren()
      if (scroll) get<HTMLElement>("current-title").scrollIntoView({ block: "center" })
    }
    step.addEventListener("change", () => select(Number(step.value)), options)
    group.addEventListener("change", () => select(pages.findIndex(p => p.group === group.value)), options)
    checks.addEventListener("change", () => { save("open"); report.textContent = "معیارهای این صفحه ذخیره شد." }, options)
    note.addEventListener("input", () => save(states.get(pages[current].id)!.status), options)
    inventory.addEventListener("toggle", showBlocks, options)
    get("prev").addEventListener("click", () => select(current - 1, true), options)
    get("next").addEventListener("click", () => select(current + 1, true), options)
    get("resume").addEventListener("click", () => {
      const next = blank()
      if (next >= 0) select(next, true)
      else report.textContent = "همهٔ صفحه‌های این نسخه تأیید شده‌اند."
    }, options)
    get("issue").addEventListener("click", () => {
      if (!note.value.trim()) { report.textContent = "محل ایراد یا نمونهٔ نقض را بنویس."; note.focus(); return }
      save("issue")
      report.textContent = "ایراد ثبت شد. این صفحه تا بازبینی دوباره در مسیر باز می‌ماند."
    }, options)
    get("pass").addEventListener("click", () => {
      if (checks.querySelector("input:not(:checked)")) {
        report.textContent = "پیش از تأیید، هر معیار را روی صفحه بررسی کن."
        checks.querySelector<HTMLInputElement>("input:not(:checked)")?.focus()
        return
      }
      save("pass")
      if (current + 1 < pages.length) select(current + 1, true)
      else if (blank() >= 0) select(blank(), true)
      else report.textContent = "همهٔ صفحه‌های این نسخه تأیید شده‌اند."
    }, options)
    window.addEventListener("storage", event => {
      if (!event.key?.startsWith(prefix)) return
      const e = pages.find(p => prefix + p.id === event.key)
      if (e) { states.set(e.id, read(e)); step.dataset.group = ""; select(current); progress() }
    }, options)
    select(current)
    progress()
    message.hidden = persistent
    if (!persistent) message.textContent = "ذخیرهٔ مرورگر در دسترس نیست. نتیجه‌ها فقط در این نشست می‌مانند."
    get("review-app").hidden = false
  } catch {
    if (!abort.signal.aborted) message.textContent = "دفتر بازبینی بارگیری نشد. پیوندهای مسیر در فهرست پایین در دسترس‌اند."
  }
}
document.addEventListener("nav", setupReview)
