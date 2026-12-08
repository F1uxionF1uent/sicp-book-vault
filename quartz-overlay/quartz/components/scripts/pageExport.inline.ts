import { setupLessonPractice } from "./lessonPractice"
import { setupReaderNotes } from "./readerNotes"

function setupPageExports() {
  for (const box of document.querySelectorAll<HTMLElement>("[data-doc-tools]")) {
    const select = box.querySelector<HTMLSelectElement>("select")!
    const download = box.querySelector<HTMLAnchorElement>("[data-doc-download]")!
    const view = box.querySelector<HTMLAnchorElement>("[data-doc-view]")!
    const copy = box.querySelector<HTMLButtonElement>("button")!
    const status = box.querySelector<HTMLElement>('[role="status"]')!
    const details = box.querySelector("details")!
    const events = new AbortController()
    const options = { signal: events.signal }
    window.addCleanup(() => events.abort())
    function update() {
      view.href = download.href = select.value
      download.download = box.dataset.name + "." + select.selectedOptions[0].dataset.ext
      status.textContent = ""
    }
    setupLessonPractice(events.signal)
    setupReaderNotes(box, events.signal)
    update()
    select.addEventListener("change", update, options)
    document.addEventListener("click", e => {
      if (!box.contains(e.target as Node)) details.open = false
    }, options)
    box.addEventListener("keydown", e => {
      if (e.key === "Escape" && details.open) {
        details.open = false
        details.querySelector("summary")?.focus()
      }
    }, options)
    copy.addEventListener("click", async () => {
      const label = select.selectedOptions[0].text
      copy.disabled = true
      try {
        const response = fetch(select.value, options).then(async r => {
          if (!r.ok) throw new Error(String(r.status))
          return r.text()
        })
        if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
          await navigator.clipboard.write([new ClipboardItem({
            "text/plain": response.then(s => new Blob([s], { type: "text/plain" })),
          })])
        } else {
          await navigator.clipboard.writeText(await response)
        }
        status.textContent = label + " کپی شد."
        details.open = false
      } catch {
        if (!events.signal.aborted) {
          details.open = true
          status.textContent = "کپی انجام نشد. از «باز کردن خروجی» یا «دانلود فایل» استفاده کن."
        }
      } finally { copy.disabled = false }
    }, options)
  }
}
document.addEventListener("nav", setupPageExports)
