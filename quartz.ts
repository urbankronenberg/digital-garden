import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { componentRegistry } from "./quartz/components/registry"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { FilePath, slugifyFilePath } from "./quartz/util/path"

// Seiten mit "explorer: false" im Frontmatter erscheinen nicht im Explorer.
// Suche, Graph, Links und Tag-Seiten bleiben unverändert.
function hiddenInExplorer(contentDir: string): string[] {
  if (!fs.existsSync(contentDir)) return []
  const hidden: string[] = []
  for (const entry of fs.readdirSync(contentDir, { recursive: true, encoding: "utf8" })) {
    if (!entry.toLowerCase().endsWith(".md")) continue
    try {
      const { data } = matter(fs.readFileSync(path.join(contentDir, entry), "utf8"), {})
      if (String(data.explorer).trim().toLowerCase() !== "false") continue
      hidden.push(slugifyFilePath(entry.split(path.sep).join("/") as FilePath).normalize("NFC"))
    } catch {
      console.warn(`[Explorer] Frontmatter nicht lesbar, Seite bleibt sichtbar: ${entry}`)
    }
  }
  return hidden
}

// Der Filter läuft im Browser und wird als Text übergeben, deshalb steht die Liste direkt darin.
// Die Bedingung mit "tags" entspricht dem Standardfilter von Quartz.
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  filterFn: new Function(
    "node",
    `const hidden = ${JSON.stringify(hiddenInExplorer("content"))};
    return node.slugSegment !== "tags" && !hidden.includes((node.data?.slug ?? "").normalize("NFC"))`,
  ),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
