import type { ContentDetails } from "../../plugins/types"
import {
  SimulationNodeDatum,
  SimulationLinkDatum,
  Simulation,
  forceSimulation,
  forceManyBody,
  forceCenter,
  forceLink,
  forceCollide,
  forceRadial,
  select,
  drag,
  zoom,
} from "d3"
import { registerEscapeHandler, removeAllChildren } from "../scripts/util"
import { FullSlug, SimpleSlug, getFullSlug, resolveRelative, simplifySlug } from "../../util/path"
import { D3Config } from "../Graph"

type NodeData = {
  id: SimpleSlug
  text: string
  tags: string[]
} & SimulationNodeDatum

type SimpleLinkData = {
  source: SimpleSlug
  target: SimpleSlug
}

type LinkData = {
  source: NodeData
  target: NodeData
} & SimulationLinkDatum<NodeData>

const localStorageKey = () => "qft:graph:" + document.body.dataset.basepath
function getVisited(): Set<SimpleSlug> {
  return new Set(JSON.parse(localStorage.getItem(localStorageKey()) ?? "[]"))
}

function addToVisited(slug: SimpleSlug) {
  const visited = getVisited()
  visited.add(slug)
  localStorage.setItem(localStorageKey(), JSON.stringify([...visited]))
}

async function renderGraph(graph: HTMLElement, fullSlug: FullSlug) {
  const slug = simplifySlug(fullSlug)
  const visited = getVisited()
  removeAllChildren(graph)

  let {
    drag: enableDrag,
    zoom: enableZoom,
    depth,
    scale,
    repelForce,
    centerForce,
    linkDistance,
    fontSize,
    opacityScale,
    removeTags,
    showTags,
    focusOnHover,
    enableRadial,
  } = JSON.parse(graph.dataset["cfg"]!) as D3Config

  const data: Map<SimpleSlug, ContentDetails> = new Map(
    Object.entries<ContentDetails>(await fetchData).map(([k, v]) => [
      simplifySlug(k as FullSlug),
      v,
    ]),
  )
  const links: SimpleLinkData[] = []
  const tags: SimpleSlug[] = []
  const validLinks = new Set(data.keys())

  for (const [source, details] of data.entries()) {
    const outgoing = details.links ?? []

    for (const dest of outgoing) {
      if (validLinks.has(dest)) {
        links.push({ source: source, target: dest })
      }
    }

    if (showTags) {
      const localTags = details.tags
        .filter((tag) => !removeTags.includes(tag))
        .map((tag) => simplifySlug(("tags/" + tag) as FullSlug))

      tags.push(...localTags.filter((tag) => !tags.includes(tag)))

      for (const tag of localTags) {
        links.push({ source: source, target: tag })
      }
    }
  }

  const neighbourhood = new Set<SimpleSlug>()
  const wl: (SimpleSlug | "__SENTINEL")[] = [slug, "__SENTINEL"]
  if (depth >= 0) {
    while (depth >= 0 && wl.length > 0) {
      // compute neighbours
      const cur = wl.shift()!
      if (cur === "__SENTINEL") {
        depth--
        wl.push("__SENTINEL")
      } else {
        neighbourhood.add(cur)
        const outgoing = links.filter((l) => l.source === cur)
        const incoming = links.filter((l) => l.target === cur)
        wl.push(...outgoing.map((l) => l.target), ...incoming.map((l) => l.source))
      }
    }
  } else {
    validLinks.forEach((id) => neighbourhood.add(id))
    if (showTags) tags.forEach((tag) => neighbourhood.add(tag))
  }

  const nodes = [...neighbourhood].map((url) => {
    const text = url.startsWith("tags/") ? "#" + url.substring(5) : (data.get(url)?.title ?? url)
    return {
      id: url,
      text,
      tags: data.get(url)?.tags ?? [],
    }
  })
  const graphData: { nodes: NodeData[]; links: LinkData[] } = {
    nodes,
    links: links
      .filter((l) => neighbourhood.has(l.source) && neighbourhood.has(l.target))
      .map((l) => ({
        source: nodes.find((n) => n.id === l.source)!,
        target: nodes.find((n) => n.id === l.target)!,
      })),
  }

  const width = graph.offsetWidth
  const height = Math.max(graph.offsetHeight, 250)

  const degree = new Map<SimpleSlug, number>()
  for (const { source, target } of graphData.links) {
    degree.set(source.id, (degree.get(source.id) ?? 0) + 1)
    degree.set(target.id, (degree.get(target.id) ?? 0) + 1)
  }

  function nodeRadius(node: NodeData) {
    return 3 + Math.sqrt(degree.get(node.id) ?? 0)
  }

  const simulation: Simulation<NodeData, LinkData> = forceSimulation<NodeData>(graphData.nodes)
    .force("charge", forceManyBody().strength(-100 * repelForce))
    .force("center", forceCenter().strength(centerForce))
    .force("link", forceLink(graphData.links).distance(linkDistance))
    .force("collide", forceCollide<NodeData>((n) => nodeRadius(n)).iterations(3))

  const radius = (Math.min(width, height) / 2) * 0.8
  if (enableRadial) simulation.force("radial", forceRadial(radius).strength(0.2))

  const svg = select(graph)
    .append("svg")
    .attr("viewBox", [0, 0, width, height].join(" "))
    .attr("width", "100%")
    .attr("height", height)
    .attr("aria-label", "نمودار پیوندهای دانش")
  const viewport = svg.append("g")
  const stage = viewport
    .append("g")
    .attr("transform", "translate(" + width / 2 + "," + height / 2 + ")")
  const edges = stage
    .append("g")
    .attr("aria-hidden", "true")
    .selectAll("line")
    .data(graphData.links)
    .join("line")
    .attr("stroke", "var(--lightgray)")
  const vertices = stage
    .append("g")
    .selectAll<SVGAElement, NodeData>("a")
    .data(graphData.nodes)
    .join((enter) => enter.append<SVGAElement>("a"))
    .attr("href", (node) => resolveRelative(fullSlug, node.id))
    .attr("aria-label", (node) => node.text)
  vertices
    .append("circle")
    .attr("r", nodeRadius)
    .attr("fill", (node) =>
      node.id === slug
        ? "var(--secondary)"
        : visited.has(node.id) || node.id.startsWith("tags/")
          ? "var(--tertiary)"
          : "var(--gray)",
    )
  vertices.append("title").text((node) => node.text)

  const label = stage
    .append("text")
    .attr("text-anchor", "middle")
    .attr("font-size", Math.max(11, 17 * fontSize) * opacityScale)
    .attr("fill", "var(--dark)")
    .attr("pointer-events", "none")
    .attr("aria-hidden", "true")
  let focused: NodeData | undefined
  function highlight(node?: NodeData) {
    focused = node
    label.text(node?.text ?? "")
    if (node) label.attr("x", node.x ?? 0).attr("y", (node.y ?? 0) - 12)
    edges.attr("opacity", (edge) =>
      !node || edge.source === node || edge.target === node ? 1 : 0.2,
    )
    if (focusOnHover) {
      const neighbors = new Set(
        graphData.links
          .filter(({ source, target }) => source === node || target === node)
          .flatMap(({ source, target }) => [source, target]),
      )
      vertices.attr("opacity", (vertex) =>
        !node || vertex === node || neighbors.has(vertex) ? 1 : 0.35,
      )
    }
  }
  vertices
    .on("pointerenter focus", (_, node) => highlight(node))
    .on("pointerleave blur", () => highlight())

  if (enableDrag) {
    vertices.call(
      drag<SVGAElement, NodeData>()
        .container(() => stage.node()!)
        .clickDistance(4)
        .on("start", (event, node) => {
          if (!event.active) simulation.alphaTarget(0.3).restart()
          node.fx = node.x
          node.fy = node.y
        })
        .on("drag", (event, node) => {
          node.fx = event.x
          node.fy = event.y
        })
        .on("end", (event, node) => {
          if (!event.active) simulation.alphaTarget(0)
          node.fx = null
          node.fy = null
        }),
    )
  }

  const camera = zoom<SVGSVGElement, unknown>()
    .extent([
      [0, 0],
      [width, height],
    ])
    .scaleExtent([0.25, 4])
    .on("zoom", ({ transform }) => viewport.attr("transform", transform.toString()))
  if (enableZoom) {
    svg.call(camera)
    svg.call(camera.scaleTo, scale)
  }

  simulation.on("tick", () => {
    vertices.attr("transform", (node) => "translate(" + node.x + "," + node.y + ")")
    edges
      .attr("x1", (edge) => edge.source.x ?? 0)
      .attr("y1", (edge) => edge.source.y ?? 0)
      .attr("x2", (edge) => edge.target.x ?? 0)
      .attr("y2", (edge) => edge.target.y ?? 0)
    if (focused) label.attr("x", focused.x ?? 0).attr("y", (focused.y ?? 0) - 12)
  })

  return () => {
    simulation.stop()
    svg.remove()
  }
}

let localGraphCleanups: (() => void)[] = []
let globalGraphCleanups: (() => void)[] = []

function cleanupLocalGraphs() {
  for (const cleanup of localGraphCleanups) {
    cleanup()
  }
  localGraphCleanups = []
}

function cleanupGlobalGraphs() {
  for (const cleanup of globalGraphCleanups) {
    cleanup()
  }
  globalGraphCleanups = []
}

document.addEventListener("nav", async (e: CustomEventMap["nav"]) => {
  const slug = e.detail.url
  addToVisited(simplifySlug(slug))

  async function renderLocalGraph() {
    cleanupLocalGraphs()
    const localGraphContainers = document.getElementsByClassName("graph-container")
    for (const container of localGraphContainers) {
      localGraphCleanups.push(await renderGraph(container as HTMLElement, slug))
    }
  }

  await renderLocalGraph()
  const handleThemeChange = () => {
    void renderLocalGraph()
  }

  document.addEventListener("themechange", handleThemeChange)
  window.addCleanup(() => {
    document.removeEventListener("themechange", handleThemeChange)
  })

  const containers = [...document.getElementsByClassName("global-graph-outer")] as HTMLElement[]
  async function renderGlobalGraph() {
    const slug = getFullSlug(window)
    for (const container of containers) {
      container.classList.add("active")
      const sidebar = container.closest(".sidebar") as HTMLElement
      if (sidebar) {
        sidebar.style.zIndex = "1"
      }

      const graphContainer = container.querySelector(".global-graph-container") as HTMLElement
      registerEscapeHandler(container, hideGlobalGraph)
      if (graphContainer) {
        globalGraphCleanups.push(await renderGraph(graphContainer, slug))
      }
    }
  }

  function hideGlobalGraph() {
    cleanupGlobalGraphs()
    for (const container of containers) {
      container.classList.remove("active")
      const sidebar = container.closest(".sidebar") as HTMLElement
      if (sidebar) {
        sidebar.style.zIndex = ""
      }
    }
  }

  async function shortcutHandler(e: HTMLElementEventMap["keydown"]) {
    if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
      e.preventDefault()
      const anyGlobalGraphOpen = containers.some((container) =>
        container.classList.contains("active"),
      )
      anyGlobalGraphOpen ? hideGlobalGraph() : renderGlobalGraph()
    }
  }

  for (const container of containers) {
    const close = container.querySelector<HTMLButtonElement>(".global-graph-close")
    close?.addEventListener("click", hideGlobalGraph)
    window.addCleanup(() => close?.removeEventListener("click", hideGlobalGraph))
  }

  const containerIcons = document.getElementsByClassName("global-graph-icon")
  Array.from(containerIcons).forEach((icon) => {
    icon.addEventListener("click", renderGlobalGraph)
    window.addCleanup(() => icon.removeEventListener("click", renderGlobalGraph))
  })

  document.addEventListener("keydown", shortcutHandler)
  window.addCleanup(() => {
    document.removeEventListener("keydown", shortcutHandler)
    cleanupLocalGraphs()
    cleanupGlobalGraphs()
  })
})
