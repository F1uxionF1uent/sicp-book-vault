import { createHash } from "node:crypto"
import type { QuartzComponent } from "./types"
// @ts-ignore Quartz bundles inline browser scripts.
import script from "./scripts/pageExport.inline"

const PageExport: QuartzComponent = ({ fileData, cfg }) => {
  if (!fileData.filePath || !fileData.relativePath || !fileData.slug) return null
  const root = new URL("https://" + cfg.baseUrl).pathname.replace(/\/$/, "")
  const id = createHash("sha256").update(fileData.slug).digest("hex").slice(0, 16)
  const prefix = root + "/static/exports/" + id
  const html = root + "/" + fileData.slug.split("/").map(encodeURIComponent).join("/") + ".html"
  const contextUrl = new URL(prefix + ".llm.txt", "https://" + cfg.baseUrl).href
  const prompt = encodeURIComponent("این صفحهٔ ویکی را بخوان و بر اساس آن به پرسش‌های من پاسخ بده. " + contextUrl)
  return <div class="page-export" data-doc-tools data-notes-key={id} data-notes-source={"content/" + fileData.relativePath} data-name={fileData.relativePath.split("/").pop()?.replace(/\.md$/, "")}>
    <button type="button" data-doc-copy aria-label="کپی قالب انتخاب‌شده">کپی</button>
    <details><summary>استخراج</summary><div class="export-options">
      <label>قالب خروجی<select data-doc-format>
        <option value={prefix + ".md"} data-ext="md">Markdown خواندنی</option>
        <option value={prefix + ".llm.txt"} data-ext="llm.txt">متن برای مدل زبانی (LLM)</option>
        <option value={prefix + ".raw.md"} data-ext="raw.md">منبع خام (Raw)</option>
        <option value={html} data-ext="html">HTML صفحه</option>
        <option value={prefix + ".code.json"} data-ext="code.json">بلوک‌های کد (JSON)</option>
        <option value={prefix + ".txt"} data-ext="txt">متن ساده</option>
      </select></label>
      <a data-router-ignore data-doc-download href={prefix + ".md"} download>دانلود فایل</a>
      <a data-router-ignore data-doc-view href={prefix + ".md"} target="_blank" rel="noopener">باز کردن خروجی</a>
      <a data-router-ignore href={root + "/llms.txt"} target="_blank" rel="noopener">نمایهٔ ویکی برای مدل‌ها</a>
      <a data-router-ignore href={root + "/llms-full.txt"} target="_blank" rel="noopener">متن کامل ویکی برای مدل‌ها</a>
      <button type="button" data-notes-open>یادداشت‌های این صفحه</button>
      <div class="export-clients">
        <a data-router-ignore href={"https://claude.ai/new?q=" + prompt} target="_blank" rel="noopener noreferrer">باز کردن در Claude</a>
        <a data-router-ignore href={"https://chatgpt.com/?q=" + prompt} target="_blank" rel="noopener noreferrer">باز کردن در ChatGPT</a>
      </div>
    </div></details>
    <span role="status" aria-live="polite"></span>
    <button type="button" class="quote-action" data-notes-selection hidden>یادداشت روی عبارت</button>
    <button type="button" data-notes-cancel-attach hidden>عبارت تازه را انتخاب کن · لغو اتصال</button>
    <dialog class="reader-notes" aria-labelledby="reader-notes-title">
      <header><h2 id="reader-notes-title">یادداشت‌های این صفحه</h2><button type="button" data-notes-close>بستن</button></header>
      <p>یادداشت‌ها در همین مرورگر ذخیره می‌شوند. برای نگه‌داشتن نسخه‌ای بیرون از مرورگر، بازخوردهای باز را کپی کن.</p>
      <form data-notes-form hidden>
        <blockquote data-notes-quote dir="auto"></blockquote>
        <label>یادداشت تو<textarea rows={3} required dir="auto"></textarea></label>
        <button type="submit">ذخیرهٔ یادداشت</button>
      </form>
      <p data-notes-hint>برای یادداشت تازه، عبارتی از متن صفحه را انتخاب کن.</p>
      <ul data-notes-list></ul>
      <button type="button" data-notes-copy>کپی بازخوردهای انتخاب‌شده</button>
      <p role="status" aria-live="polite"></p>
    </dialog>
  </div>
}
PageExport.afterDOMLoaded = script
export default PageExport
