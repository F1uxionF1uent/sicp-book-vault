import type { QuartzComponent } from "./types"
import { navigationLabel } from "../util/navigationLabel"

const FolderTitle: QuartzComponent = ({ fileData }) => (
  <h1 class="article-title">{navigationLabel(fileData.frontmatter?.title ?? "").primary}</h1>
)

export default FolderTitle
