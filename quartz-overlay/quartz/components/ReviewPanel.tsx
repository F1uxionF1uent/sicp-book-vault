import site from "../../site-runtime.json"
import type { QuartzComponent } from "./types"
import { coursePages } from "../util/course"
import { resolveRelative } from "../util/path"
// @ts-ignore
import script from "./scripts/review.inline"

const ReviewPanel: QuartzComponent = ({ fileData, allFiles }) => {
  if (fileData.slug !== site.review) return null
  const pages = coursePages(allFiles)
  return <section class="review-workbench" aria-label="دفتر بازبینی" data-review-root>
    <p data-review-loading role="status">در حال بارگیری مسیر بازبینی…</p>
    <div data-review-app hidden>
      <div class="review-progress"><strong data-progress-text></strong><progress max="100" value="0" aria-label="پیشرفت بازبینی"></progress></div>
      <div class="review-pickers">
        <label>بخش مسیر<select data-group></select></label>
        <label>صفحه<select data-step></select></label>
      </div>
      <h2 data-current-title></h2>
      <a data-open-page target="_blank" rel="noopener" data-router-ignore class="review-open">خواندن صفحه ↗</a>
      <p data-purpose></p>
      <details class="review-inventory"><summary>اجزای این صفحه و محل بررسی</summary>
        <ol data-blocks></ol>
      </details>
      <fieldset><legend>معیار پذیرش همین صفحه</legend><div data-checks></div></fieldset>
      <label class="review-note">شاهد یا محل ایراد<textarea data-note rows={2}
        placeholder="عنوان بخش، عبارت موردنظر یا نشانی پیوند را بنویس."></textarea></label>
      <div class="review-commands">
        <button type="button" data-pass>تأیید و ادامه</button>
        <button type="button" data-issue>ثبت ایراد</button>
        <button type="button" data-resume>اولین گام باز</button>
      </div>
      <p role="status" aria-live="polite" data-result></p>
      <div class="review-commands review-paging">
        <button type="button" data-prev>→ گام قبلی</button><button type="button" data-next>گام بعدی ←</button>
      </div>
    </div>
    <details class="review-fallback"><summary>فهرست پیوندهای صفحه‌ها</summary>
      <ol data-review-list>{pages.map(p => <li key={p.slug}><a class="internal"
        href={resolveRelative(fileData.slug!, p.slug!)}>{p.frontmatter?.title}</a></li>)}</ol>
    </details>
  </section>
}
ReviewPanel.afterDOMLoaded = script
export default ReviewPanel
