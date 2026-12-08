// Markdown authors opt in with data attributes. Widgets never interpret code.
export function setupLessonPractice(signal: AbortSignal) {
  const on = { signal }
  for (const form of document.querySelectorAll<HTMLFormElement>("article form[data-practice]")) {
    const input = form.querySelector<HTMLInputElement>("[name=answer]")
    const status = form.querySelector<HTMLElement>("[role=status]")
    if (!input || !status) continue
    const normalize = (s: string) => s.trim().normalize("NFKC").toLowerCase()
      .replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15))
    form.addEventListener("submit", e => {
      e.preventDefault()
      const correct = normalize(input.value) === normalize(form.dataset.practice ?? "")
      status.textContent = correct ? (form.dataset.correct || "درست است.") : (form.dataset.retry || "دوباره امتحان کن.")
    }, on)
  }
  for (const form of document.querySelectorAll<HTMLFormElement>("article form[data-worksheet]")) {
    const key = ["qft", document.body.dataset.basepath, document.body.dataset.slug, form.dataset.worksheet].join(":")
    const fields = [...form.querySelectorAll<HTMLTextAreaElement>("textarea[name]")]
    const status = form.querySelector<HTMLElement>("[role=status]")
    for (const field of fields) {
      try { field.value = localStorage.getItem(key + ":" + field.name) ?? field.value } catch {}
      field.addEventListener("input", () => {
        try {
          localStorage.setItem(key + ":" + field.name, field.value)
          if (status) status.textContent = "ذخیره شد."
        } catch { if (status) status.textContent = "ذخیرهٔ محلی در دسترس نیست." }
      }, on)
    }
    form.addEventListener("submit", async event => {
      event.preventDefault()
      const text = fields.map(f => "## " + (f.labels?.[0]?.textContent?.trim() || f.name) + "\n" + f.value)
      try {
        await navigator.clipboard.writeText(text.join("\n\n"))
        if (status) status.textContent = "کپی شد."
      } catch { if (status) status.textContent = "دسترسی به کلیپ‌بورد ممکن نشد." }
    }, on)
  }
}
