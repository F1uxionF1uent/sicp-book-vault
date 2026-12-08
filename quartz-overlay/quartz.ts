import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import site from "./site-runtime.json"
import ArticleNavigation from "./quartz/components/ArticleNavigation"
import CourseContext from "./quartz/components/CourseContext"
import ReviewPanel from "./quartz/components/ReviewPanel"
import Explorer from "./quartz/components/Explorer"
import Breadcrumbs from "./quartz/components/Breadcrumbs"
import Footer from "./quartz/components/Footer"
import FolderContent from "./quartz/components/pages/FolderContent"
import FolderTitle from "./quartz/components/FolderTitle"
import PageExport from "./quartz/components/PageExport"
import Graph from "./quartz/components/Graph"
import { AtlasContent } from "./quartz/plugins/transformers/atlasContent"
import { PersianTypography } from "./quartz/plugins/transformers/persianTypography"

const config = await loadQuartzConfig()
config.plugins.transformers.push(AtlasContent(), PersianTypography())
for (const page of config.plugins.pageTypes ?? []) {
  if ("layout" in page && page.layout === "folder") page.body = FolderContent
}
const base = (await loadQuartzLayout()).defaults
export const layout = await loadQuartzLayout({
  defaults: {
    right: [Graph(), ...base.right ?? []],
    left: [...base.left ?? [], Explorer({ folderClickBehavior: "collapse", filterFn: n => n.slugSegment !== "tags" })],
    beforeBody: [Breadcrumbs({ showCurrentPage: false }), ...base.beforeBody ?? []],
    afterBody: [ReviewPanel],
    footer: [Footer({ links: site.repository ? { GitHub: "https://github.com/" + site.repository } : {} })],
  },
  byPageType: { folder: { beforeBody: [Breadcrumbs({ showCurrentPage: false }), FolderTitle, PageExport, ArticleNavigation("top"), CourseContext], afterBody: [ArticleNavigation("bottom"), ReviewPanel] }, content: {
    beforeBody: [Breadcrumbs({ showCurrentPage: false }), ...base.beforeBody ?? [], PageExport, ArticleNavigation("top"), CourseContext],
    afterBody: [ArticleNavigation("bottom"), ReviewPanel],
  } },
})
export default config
