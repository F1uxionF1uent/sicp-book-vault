type Passage = { quote: string; anchor: string; offset?: number }
type ReaderNote = Passage & { id: string; note: string; resolved: boolean }

export function setupReaderNotes(box: HTMLElement, signal: AbortSignal) {
  const article = document.querySelector(".center > article, .center > .folder-directory article")
  if (!article) return
  const options = { signal }
  const dialog = box.querySelector("dialog")!
  const form = dialog.querySelector("form")!
  const field = form.querySelector("textarea")!
  const picker = box.querySelector<HTMLButtonElement>("[data-notes-selection]")!
  const list = dialog.querySelector("ul")!
  const copy = dialog.querySelector<HTMLButtonElement>("[data-notes-copy]")!
  const status = dialog.querySelector<HTMLElement>("[role=status]")!
  const key = "qft:quote:" + document.body.dataset.basepath + ":" + box.dataset.notesKey + ":"
  const page = new URL(location.pathname, location.origin)
  const records = new Map<string, ReaderNote>()
  let selection: Passage | null = null
  let draft: Passage | null = null
  let editing: ReaderNote | null = null

  const excluded = new Set<string>()
  let reattaching: ReaderNote | null = null
  const cancel = box.querySelector<HTMLButtonElement>("[data-notes-cancel-attach]")!
  function endAttach() {
    reattaching = null
    cancel.hidden = true
    picker.textContent = "یادداشت روی عبارت"
  }
  function findQuote(note: Passage) {
    const anchor = document.getElementById(note.anchor)
    const scopes = anchor && article!.contains(anchor) ? [anchor, article!] : [article!]
    for (const scope of scopes) {
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT)
      const nodes: Text[] = []
      let full = ""
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        nodes.push(node as Text)
        full += node.textContent ?? ""
      }
      const exact = scope === anchor && note.offset !== undefined && full.startsWith(note.quote, note.offset)
      const start = exact ? note.offset! : full.indexOf(note.quote)
      if (start < 0 || (!exact && start !== full.lastIndexOf(note.quote))) continue
      const end = start + note.quote.length
      const range = new Range()
      let offset = 0
      for (const node of nodes) {
        const next = offset + node.length
        if (offset <= start && start < next) range.setStart(node, start - offset)
        if (offset < end && end <= next) {
          range.setEnd(node, end - offset)
          return range
        }
        offset = next
      }
    }
  }

  function passageUrl(passage: Passage) {
    const encoded = encodeURIComponent(passage.quote).replaceAll("-", "%2D")
    return page.href + "#" + encodeURIComponent(passage.anchor) + ":~:text=" + encoded
  }

  function render() {
    list.replaceChildren()
    const notes = [...records.values()]
    copy.disabled = !notes.some(n => !n.resolved && !excluded.has(n.id))
    const ranges: Range[] = []
    for (const item of notes) {
      const row = document.createElement("li")
      const quote = document.createElement("a")
      quote.href = passageUrl(item)
      quote.dataset.routerIgnore = ""
      quote.textContent = item.quote
      const range = findQuote(item)
      if (range && !item.resolved) ranges.push(range)
      if (range) {
        quote.onclick = e => {
          e.preventDefault()
          dialog.close()
          range.startContainer.parentElement?.scrollIntoView({ block: "center" })
          const selected = window.getSelection()
          selected?.removeAllRanges()
          selected?.addRange(range)
        }
      } else {
        quote.removeAttribute("href")
        quote.title = "محل دقیق عبارت در متن فعلی پیدا نشد."
      }
      const body = document.createElement("p")
      body.dir = "auto"
      body.textContent = item.note
      const toggle = document.createElement("button")
      toggle.type = "button"
      toggle.textContent = item.resolved ? "بازگشایی" : "حل شد"
      row.dataset.resolved = String(item.resolved)
      toggle.onclick = () => save({ ...item, resolved: !item.resolved })
      const edit = document.createElement("button")
      edit.type = "button"
      edit.textContent = "ویرایش"
      edit.onclick = () => {
        editing = item
        draft = item
        form.hidden = false
        form.querySelector("blockquote")!.textContent = item.quote
        field.value = item.note
        field.focus()
      }
      if (!item.resolved) {
        const label = document.createElement("label")
        const check = document.createElement("input")
        check.type = "checkbox"
        check.checked = !excluded.has(item.id)
        check.onchange = () => {
          if (check.checked) excluded.delete(item.id)
          else excluded.add(item.id)
          copy.disabled = !notes.some(n => !n.resolved && !excluded.has(n.id))
        }
        label.append(check, " همراه بازخورد کپی شود")
        row.append(label)
      }
      row.append(quote, body, toggle, edit)
      if (!range) {
        const attach = document.createElement("button")
        attach.type = "button"
        attach.textContent = "اتصال به عبارت تازه"
        attach.onclick = () => {
          reattaching = item
          dialog.close()
          picker.textContent = "اتصال یادداشت به این عبارت"
          cancel.hidden = false
        }
        row.append(attach)
      }
      if (!range) row.append(document.createTextNode(" محل عبارت نیاز به بازبینی دارد."))
      list.append(row)
    }
    if (typeof Highlight !== "undefined" && CSS.highlights) {
      CSS.highlights.set("reader-passages", new Highlight(...ranges))
    }
  }

  function load() {
    try {
      const stored = new Map<string, ReaderNote>()
      for (const name of Object.keys(localStorage).filter(k => k.startsWith(key)).sort()) {
        const note = JSON.parse(localStorage.getItem(name) ?? "null")
        if (note && typeof note.id === "string" && typeof note.quote === "string" &&
          typeof note.note === "string" && typeof note.anchor === "string" &&
          typeof note.resolved === "boolean") stored.set(note.id, note)
      }
      records.clear()
      for (const [id, note] of stored) records.set(id, note)
    } catch { status.textContent = "خواندن یادداشت‌ها از حافظهٔ مرورگر ممکن نشد." }
    render()
  }

  function save(note: ReaderNote) {
    try {
      localStorage.setItem(key + note.id, JSON.stringify(note))
    } catch {
      status.textContent = "مرورگر یادداشت را ذخیره نکرد. متن را پیش از بستن کپی کن."
      return false
    }
    load()
    status.textContent = "تغییرات ذخیره شد."
    return true
  }

  function refreshSelection() {
    if (dialog.open) return
    const current = window.getSelection()
    const quote = current?.toString().trim()
    const range = current?.rangeCount ? current.getRangeAt(0) : undefined
    selection = null
    if (range && quote && article!.contains(range.commonAncestorContainer)) {
      const node = range.startContainer
      const element = node instanceof Element ? node : node.parentElement
      const anchor = element?.closest("[id]")
      selection = { quote, anchor: anchor?.id ?? "" }
      if (anchor && anchor.contains(range.commonAncestorContainer)) {
        const before = document.createRange()
        before.selectNodeContents(anchor)
        before.setEnd(range.startContainer, range.startOffset)
        selection.offset = before.toString().length + range.toString().indexOf(quote)
      }
    }
    picker.hidden = !selection
  }

  function open(passage: Passage | null) {
    editing = null
    draft = passage
    field.value = ""
    status.textContent = ""
    form.hidden = !passage
    dialog.querySelector<HTMLElement>("[data-notes-hint]")!.hidden = !!passage
    form.querySelector("blockquote")!.textContent = passage?.quote ?? ""
    picker.hidden = true
    box.querySelector("details")!.open = false
    load()
    dialog.showModal()
    if (passage) field.focus()
  }

  document.addEventListener("selectionchange", refreshSelection, options)
  picker.addEventListener("pointerdown", e => e.preventDefault(), options)
  function useSelection() {
    if (!selection) return
    if (reattaching) {
      const item = records.get(reattaching.id) ?? reattaching
      open(null)
      if (save({ ...item, offset: undefined, ...selection })) endAttach()
    } else open(selection)
  }
  cancel.addEventListener("click", () => { endAttach(); open(null) }, options)
  picker.addEventListener("click", useSelection, options)
  box.querySelector("[data-notes-open]")!.addEventListener("click", () => { endAttach(); open(null) }, options)
  dialog.querySelector("[data-notes-close]")!.addEventListener("click", () => dialog.close(), options)
  dialog.addEventListener("close", () => {
    draft = selection = null
    picker.hidden = true
    box.querySelector("summary")?.focus({ preventScroll: true })
  }, options)
  document.addEventListener("keydown", e => {
    if (!dialog.open && (e.ctrlKey || e.metaKey) && e.shiftKey && e.code === "KeyM" && selection) {
      e.preventDefault()
      useSelection()
    }
  }, options)
  form.addEventListener("submit", e => {
    e.preventDefault()
    const note = field.value.trim()
    if (!draft || !note) return
    if (save({ ...draft, note, id: editing?.id ?? crypto.randomUUID(), resolved: editing?.resolved ?? false })) {
      form.hidden = true
      draft = null
    }
  }, options)
  copy.addEventListener("click", async () => {
    const title = document.querySelector("h1")?.textContent ?? document.title
    const lines = ["# بازخورد — " + title, page.href, box.dataset.notesSource ?? "", ""]
    for (const note of records.values()) {
      if (!note.resolved && !excluded.has(note.id)) lines.push("> " + note.quote.replaceAll("\n", "\n> "), "", note.note, passageUrl(note), "")
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"))
      status.textContent = "بازخوردهای انتخاب‌شده کپی شدند."
    } catch { status.textContent = "دسترسی به کلیپ‌بورد ممکن نشد. متن یادداشت‌ها را انتخاب و کپی کن." }
  }, options)
  window.addEventListener("storage", e => {
    if (e.key === null || e.key.startsWith(key)) load()
  }, options)
  load()
  signal.addEventListener("abort", () => {
    if (typeof Highlight !== "undefined") CSS.highlights?.delete("reader-passages")
  }, { once: true })
}
