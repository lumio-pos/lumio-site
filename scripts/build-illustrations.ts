/**
 * Splits the Figma SVG exports in src/assets/illustrations/source into one cropped file per layer,
 * and writes the typed manifest that <Illustration> reads.
 *
 *   bun run build:illustrations
 *
 * To update artwork: export the component from Figma as SVG, replace the file in source/, run this.
 * The export leaves out what lies wholly outside the canvas. The page shows some of that on a wide screen, so
 * hero-desktop.svg also has 11 paths of the second customer (`Edge_1` to `Edge_11`), added from their outlines in Figma.
 * Paths are only moved between files and minified, never redrawn.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { optimize, type CustomPlugin } from 'svgo'

type Root = Parameters<CustomPlugin['fn']>[0]
type Element = Extract<Root['children'][number], { type: 'element' }>
interface Box {
  x: number
  y: number
  width: number
  height: number
}

/** A layer made from part of a Figma group: the paths from `from` up to, not including, `to`. */
interface Part {
  id: string
  from: number
  to?: number
}

interface Source {
  /** Figma name of the component. */
  root: string
  /** Groups that move in parts. The parts keep the paint order of the group. */
  split?: Record<string, Part[]>
  /** Neighbouring groups that move as one. */
  merge?: Record<string, string[]>
  /** Frames filled by the page at run time, for example a live tablet screen. */
  slots?: Record<string, string>
  /**
   * Lowest canvas pixel of a layer whose rest is hidden behind another one. Without it, the hidden part
   * shows as a hairline between two shapes of the layer in front when the artwork is scaled.
   */
  cutBelow?: Record<string, number>
  /** One file for the whole artwork. */
  flat?: string
  /** Writes only these layers, and leaves them out of the manifest: the section places the files itself. */
  filesOnly?: string[]
}

const parts = (prefix: string, size: number, count: number): Part[] =>
  Array.from({ length: count }, (_, i) => ({ id: `${prefix}-${i + 1}`, from: i * size, to: (i + 1) * size }))

const skyAndCloud = (cloud: number): Part[] => [
  { id: 'sky', from: 0, to: cloud },
  { id: 'cloud', from: cloud },
]

/** The shutter runs behind the awning and in front of the window, which is complete behind it. */
const shopAndShutter = (shutter: number, awning: number): Part[] => [
  { id: 'shop', from: 0, to: shutter },
  { id: 'shutter', from: shutter, to: awning },
  { id: 'awning', from: awning },
]

const sources: Record<string, Source> = {
  'hero-desktop': {
    root: 'Illustration/Site/Hero desktop',
    split: {
      lamps: parts('lamp', 5, 3),
      customers: [
        { id: 'customer-front-shadow', from: 0, to: 1 },
        { id: 'customer-back-shadow', from: 1, to: 2 },
        { id: 'customer-back', from: 2, to: 36 },
        // Begins with the arm that holds the bag, which Figma draws behind the rest of him.
        { id: 'customer-front', from: 36, to: 75 },
      ],
    },
    slots: { screen: 'Tablet screen' },
    cutBelow: { cashier: 704 },
  },
  'hero-mobile': {
    root: 'Illustration/Site/Hero mobile',
    split: { lamps: parts('lamp', 5, 2) },
    slots: { screen: 'Tablet screen' },
    cutBelow: { cashier: 352 },
  },
  'problem-night': {
    root: 'Illustration/Site/Problem night',
    split: {
      loose: [
        { id: 'paper-1', from: 0, to: 6 },
        { id: 'paper-2', from: 6, to: 12 },
        { id: 'paper-3', from: 12 },
      ],
    },
  },
  'day-morning': {
    root: 'Illustration/Site/Day morning',
    split: { sky: skyAndCloud(2), shop: shopAndShutter(24, 31) },
  },
  'day-noon': { root: 'Illustration/Site/Day noon', split: { sky: skyAndCloud(1) } },
  'day-afternoon': { root: 'Illustration/Site/Day afternoon', split: { sky: skyAndCloud(2) } },
  'day-night': { root: 'Illustration/Site/Day night', split: { shop: shopAndShutter(19, 32) } },
  'recipe-cup': { root: 'Illustration/Site/Recipe cup', split: { ice: parts('ice', 2, 4) } },
  'proof-check': {
    root: 'Illustration/Site/Proof check',
    merge: { 'magnifier-arm': ['magnifier', 'arm'] },
  },
  'cta-receipt-desktop': {
    root: 'Illustration/Site/CTA receipt desktop',
    split: {
      'counter-top': [
        { id: 'coffee', from: 0, to: 5 },
        { id: 'plant', from: 5 },
      ],
    },
    // Her feet are behind the counter.
    cutBelow: { owner: 740 },
    filesOnly: ['sun', 'receipt', 'printer', 'owner', 'coffee', 'plant'],
  },
  'cta-receipt-mobile': { root: 'Illustration/Site/CTA receipt mobile', filesOnly: ['receipt', 'printer'] },
  'back-office-login': { root: 'Illustration/Hero/Back-office login' },
  'something-went-wrong': { root: 'Illustration/Spot/Something went wrong' },
  'no-search-results': { root: 'Illustration/Spot/No search results' },
  'empty-transaction-history': { root: 'Illustration/Spot/Empty transaction history' },
  welcome: { root: 'Illustration/Scene/Welcome' },
  'device-tablet': { root: 'Device/Tablet', flat: 'frame', slots: { screen: 'Screen' } },
  'device-phone': { root: 'Device/Phone', flat: 'frame', slots: { screen: 'Screen' } },
  'device-laptop': { root: 'Device/Laptop', flat: 'frame', slots: { screen: 'Screen' } },
  'product-iced-coffee': { root: 'product-1', flat: 'art' },
  'product-croissant': { root: 'product-7', flat: 'art' },
  'product-fries': { root: 'product-12', flat: 'art' },
}

/**
 * Layers up to this size become data URIs in the JavaScript bundle, larger ones are files.
 * Measured on all artwork: 700 inlines two thirds of the layers for 6 KB of compressed script.
 * The Vite default of 4096 would cost 25 KB, and no inlining 129 files.
 */
const INLINE_LIMIT = 700

const outDir = join(dirname(fileURLToPath(import.meta.url)), '../src/assets/illustrations')
const round = (value: number, digits = 4) => Number(value.toFixed(digits))
const isElement = (node: Root['children'][number]): node is Element => node.type === 'element'
const elements = (node: Root | Element) => node.children.filter(isElement)

function find(node: Root | Element, test: (element: Element) => boolean): Element | undefined {
  for (const child of elements(node)) {
    const hit = test(child) ? child : find(child, test)
    if (hit) return hit
  }
}

/** Runs a function on the parsed SVG. svgo is the parser too, so the script needs no other one. */
function parse(svg: string, visit: (root: Root) => void, minify = false) {
  const plugin: CustomPlugin = { name: 'visit', fn: (root) => visit(root) }
  return optimize(svg, {
    multipass: false,
    floatPrecision: 2,
    plugins: minify ? [plugin, 'preset-default'] : [plugin],
    js2svg: minify ? undefined : { pretty: true, indent: 1 },
  }).data
}

/** Screenshots are separate files, so the pictures that Figma embeds are taken out of the source. */
function removeRasters(svg: string) {
  return parse(svg, (root) => {
    const walk = (node: Root | Element) => {
      node.children = node.children.filter(
        (child) =>
          !isElement(child) ||
          !(['image', 'pattern'].includes(child.name) || child.attributes.id?.startsWith('Screenshot/')),
      )
      elements(node).forEach(walk)
    }
    walk(root)
  })
}

/** Exact bounds of a path. Figma exports absolute M, L, H, V, C and Z only. */
function pathBounds(d: string) {
  const xs: number[] = []
  const ys: number[] = []
  let x = 0
  let y = 0
  const extrema = (p0: number, p1: number, p2: number, p3: number, out: number[]) => {
    const a = -p0 + 3 * p1 - 3 * p2 + p3
    const b = 2 * (p0 - 2 * p1 + p2)
    const c = p1 - p0
    const root = Math.sqrt(Math.max(0, b * b - 4 * a * c))
    const candidates = Math.abs(a) < 1e-9 ? [-c / b] : [(-b + root) / (2 * a), (-b - root) / (2 * a)]
    for (const t of candidates) {
      if (!(t > 0 && t < 1)) continue
      const s = 1 - t
      out.push(s * s * s * p0 + 3 * s * s * t * p1 + 3 * s * t * t * p2 + t * t * t * p3)
    }
  }
  for (const [, command = '', args = ''] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number)
    const step = { M: 2, L: 2, H: 1, V: 1, C: 6, Z: 0 }[command]
    if (step === undefined) throw new Error(`Path command ${command} is not supported`)
    for (let i = 0; i < n.length; i += step) {
      const [a = 0, b = 0, c = 0, e = 0, f = 0, g = 0] = n.slice(i, i + step)
      const [toX, toY] = command === 'H' ? [a, y] : command === 'V' ? [x, a] : command === 'C' ? [f, g] : [a, b]
      if (command === 'C') {
        extrema(x, a, c, toX, xs)
        extrema(y, b, e, toY, ys)
      }
      ;[x, y] = [toX, toY]
      xs.push(x)
      ys.push(y)
    }
  }
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) }
}

/** Bounds of what is painted, strokes included, on whole canvas pixels so that no edge is cut. */
function paintBounds(nodes: Element[]): Box {
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity]
  const visit = (node: Element) => {
    const { attributes: a } = node
    if (a.transform) throw new Error(`Transform on ${a.id}: not supported, flatten it in Figma`)
    if (node.name === 'g') return elements(node).forEach(visit)
    const [x, y] = [Number(a.x ?? 0), Number(a.y ?? 0)]
    const box =
      node.name === 'rect'
        ? { left: x, top: y, right: x + Number(a.width), bottom: y + Number(a.height) }
        : pathBounds(a.d ?? '')
    const stroke = a.stroke ? Number(a['stroke-width'] ?? 1) / 2 : 0
    left = Math.min(left, box.left - stroke)
    top = Math.min(top, box.top - stroke)
    right = Math.max(right, box.right + stroke)
    bottom = Math.max(bottom, box.bottom + stroke)
  }
  nodes.forEach(visit)
  // The small tolerance keeps 940.0001 from adding a pixel.
  const [x, y] = [Math.floor(left + 0.01), Math.floor(top + 0.01)]
  return { x, y, width: Math.ceil(right - 0.01) - x, height: Math.ceil(bottom - 0.01) - y }
}

function writeLayer(svg: string, root: string, pick: (component: Element) => Element[], bottom = Infinity) {
  let box: Box | undefined
  const data = parse(
    svg,
    (document) => {
      const component = findComponent(document, root)
      const nodes = pick(component)
      const layerBox = paintBounds(nodes)
      layerBox.height = Math.min(layerBox.height, bottom - layerBox.y)
      box = layerBox
      const { x, y, width, height } = layerBox
      document.children = [
        {
          type: 'element',
          name: 'svg',
          attributes: {
            xmlns: 'http://www.w3.org/2000/svg',
            width: String(width),
            height: String(height),
            viewBox: `${x} ${y} ${width} ${height}`,
            fill: 'none',
          },
          children: nodes,
        },
      ]
    },
    true,
  )
  if (!box) throw new Error(`Nothing written for ${root}`)
  return { data, box }
}

function findComponent(document: Root, name: string): Element {
  let component = find(document, (element) => element.attributes.id === name)
  // An exported component sits in a frame of the same name.
  for (let inner = component; inner; inner = find(inner, (element) => element.attributes.id === name)) component = inner
  if (!component) throw new Error(`No group "${name}" in the export`)
  return component
}

/** The size of the component: its clip, its first full-size rect, or the size of the export. */
function canvasSize(document: Root, component: Element, flat: boolean) {
  const svg = elements(document)[0]
  const first = elements(component)[0]
  // A thumbnail is exported on whole pixels, its own background has the true size.
  if (flat && first?.name === 'path') {
    const box = pathBounds(first.attributes.d ?? '')
    if (box.left === 0 && box.top === 0 && Number(svg?.attributes.width) < 100) return { width: box.right, height: box.bottom }
  }
  return { width: Number(svg?.attributes.width), height: Number(svg?.attributes.height) }
}

const identifier = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())
const imports: string[] = []
const entries: string[] = []
const report: Record<string, string | number>[] = []

for (const [name, source] of Object.entries(sources)) {
  const file = join(outDir, 'source', `${name}.svg`)
  let svg = readFileSync(file, 'utf8')
  if (svg.includes('data:image')) {
    svg = removeRasters(svg)
    writeFileSync(file, svg)
  }

  const slotFrames = Object.values(source.slots ?? {})
  const merged = Object.values(source.merge ?? {}).flat()
  const layers: { id: string; pick: (component: Element) => Element[] }[] = []
  const slots: { id: string; after: string; box: Box; rx: number }[] = []
  let canvas = { width: 0, height: 0 }
  let clip = false

  parse(svg, (document) => {
    const component = findComponent(document, source.root)
    canvas = canvasSize(document, component, Boolean(source.flat))
    clip = Boolean(component.attributes['clip-path'])
    const isSlot = (element: Element) => slotFrames.includes(element.attributes.id ?? '')
    if (source.flat) {
      layers.push({ id: source.flat, pick: (root) => elements(root).filter((element) => !isSlot(element)) })
    }
    for (const group of elements(component)) {
      const id = group.attributes.id ?? ''
      const slot = Object.entries(source.slots ?? {}).find(([, frame]) => frame === id)?.[0]
      if (slot) {
        const { x, y, width, height, rx } = find(group, (element) => element.name === 'rect')?.attributes ?? {}
        const box = { x: Number(x), y: Number(y), width: Number(width), height: Number(height) }
        slots.push({ id: slot, after: layers.at(-1)?.id ?? '', box, rx: Number(rx) })
        continue
      }
      if (source.flat) continue
      const byId = (root: Element, groupId: string) => elements(root).filter((element) => element.attributes.id === groupId)
      const merge = Object.entries(source.merge ?? {}).find(([, ids]) => ids[0] === id)
      if (merge) layers.push({ id: merge[0], pick: (root) => merge[1].flatMap((groupId) => byId(root, groupId)) })
      else if (merged.includes(id)) continue
      else if (source.split?.[id]) {
        const count = elements(group).length
        const end = source.split[id].at(-1)?.to
        // Another number of paths means that the artwork changed, and that the parts would get wrong paths.
        if (end !== undefined && end !== count) throw new Error(`${name}: "${id}" has ${count} paths, and its parts end at ${end}`)
        for (const part of source.split[id]) {
          layers.push({ id: part.id, pick: (root) => byId(root, id).flatMap((element) => elements(element).slice(part.from, part.to)) })
        }
      } else layers.push({ id, pick: (root) => byId(root, id) })
    }
  })

  const dir = join(outDir, name)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })

  const percent = ({ x, y, width, height }: Box) =>
    [
      `x: ${round((x / canvas.width) * 100)}`,
      `y: ${round((y / canvas.height) * 100)}`,
      `width: ${round((width / canvas.width) * 100)}`,
      `height: ${round((height / canvas.height) * 100)}`,
    ].join(', ')

  let raw = 0
  let gzip = 0
  const written = layers.filter(({ id }) => !source.filesOnly || source.filesOnly.includes(id))
  const layerLines = written.map(({ id, pick }) => {
    const { data, box } = writeLayer(svg, source.root, pick, source.cutBelow?.[id])
    writeFileSync(join(dir, `${id}.svg`), data)
    raw += data.length
    gzip += gzipSync(data).length
    if (source.filesOnly) return ''
    const variable = identifier(`${name}-${id}`)
    imports.push(`import ${variable} from './${name}/${id}.svg?${data.length <= INLINE_LIMIT ? 'inline' : 'no-inline'}'`)
    return `      { id: '${id}', src: ${variable}, ${percent(box)} },`
  })
  const slotLines = slots.map(({ id, after, box, rx }) => {
    const radius = `${round((rx / box.width) * 100)}% / ${round((rx / box.height) * 100)}%`
    return `      { id: '${id}', after: '${after}', ${percent(box)}, radius: '${radius}' },`
  })
  report.push({ name, layers: written.length, 'raw B': raw, 'gzip B': gzip })
  if (source.filesOnly) continue
  entries.push(
    [
      `  '${name}': {`,
      `    width: ${round(canvas.width)},`,
      `    height: ${round(canvas.height)},`,
      `    clip: ${clip},`,
      `    layers: [`,
      ...layerLines,
      `    ],`,
      slotLines.length ? [`    slots: [`, ...slotLines, `    ],`].join('\n') : `    slots: [],`,
      `  },`,
    ].join('\n'),
  )
}

writeFileSync(
  join(outDir, 'manifest.ts'),
  `// Written by scripts/build-illustrations.ts. Do not edit.
// Layers are in paint order. Positions and sizes are percentages of the canvas.
${imports.join('\n')}

export const illustrations = {
${entries.join('\n')}
} as const
`,
)
console.table(report)
