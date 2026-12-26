#!/usr/bin/env node
// Kopiert alle Obsidian-Notizen mit dem Tag #digital-garden (samt Anhängen)
// in den content-Ordner von Quartz. Der Vault wird nur gelesen, nie verändert.
// Notizen mit "draft: true" in den Properties bleiben privat.
//
//   node garten-sync.mjs --probe   zeigt nur an, was passieren würde
//   node garten-sync.mjs           überträgt

import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

// ---- Einstellungen ----
const TAG = "digital-garden"
const VAULT = path.join(os.homedir(), "Obsidian")
// Oberste Ordner, die auf der Website anders heissen sollen: "in Obsidian": "auf der Website"
const RENAME = { "Vault One": "" }
// -----------------------

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const CONTENT = path.join(ROOT, "content")
const MANIFEST = path.join(ROOT, ".garten-sync.json")
const probe = process.argv.includes("--probe")
const norm = (s) => s.normalize("NFC").toLowerCase()

function fail(msg) {
  console.error("Abbruch: " + msg)
  process.exit(1)
}
if (!fs.existsSync(VAULT)) fail(`Vault nicht gefunden: ${VAULT}`)
if (!fs.existsSync(CONTENT)) fail(`Kein content-Ordner neben dem Skript: ${CONTENT}`)

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "node_modules") continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (e.isFile()) out.push(path.relative(VAULT, p))
  }
  return out
}

// Pfad einer Vault-Datei auf der Website
function target(f) {
  const [top, ...rest] = f.split(path.sep)
  return rest.length && Object.hasOwn(RENAME, top) ? path.join(RENAME[top], ...rest) : f
}

function split(text) {
  const m = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
  return m ? [m[1], text.slice(m[0].length)] : ["", text]
}

const isTag = (t) => {
  const c = norm(t.trim().replace(/^["']|["']$/g, "").replace(/^#/, ""))
  return c === TAG || c.startsWith(TAG + "/")
}

function frontmatterTags(fm) {
  const lines = fm.split(/\r?\n/)
  const i = lines.findIndex((l) => /^tags?\s*:/i.test(l))
  if (i < 0) return []
  const inline = lines[i].replace(/^tags?\s*:/i, "").trim()
  if (inline) return inline.replace(/^\[|\]$/g, "").split(/[,\s]+/)
  const tags = []
  for (const l of lines.slice(i + 1)) {
    const m = l.match(/^\s*-\s+(.+)$/)
    if (!m) break
    tags.push(m[1])
  }
  return tags
}

const withoutCode = (s) =>
  s.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "").replace(/`[^`\n]*`/g, "")

function isPublic(text) {
  const [fm, body] = split(text)
  if (frontmatterTags(fm).some(isTag)) return true
  return [...withoutCode(body).matchAll(/(?:^|\s)#([\p{L}\p{N}_/-]+)/gmu)].some((m) => isTag(m[1]))
}

const isDraft = (text) => /^draft\s*:\s*["']?true["']?\s*(?:#.*)?$/im.test(split(text)[0])

const files = walk(VAULT)
const byPath = new Map(files.map((f) => [norm(f), f]))
const byName = new Map()
for (const f of files) {
  const k = norm(path.basename(f))
  if (!byName.has(k)) byName.set(k, f)
}

function attachments(note, text) {
  const body = withoutCode(split(text)[1])
  const targets = [
    ...[...body.matchAll(/\[\[([^\]|#]+)[^\]]*\]\]/g)].map((m) => m[1]),
    ...[...body.matchAll(/\]\(<([^>]+)>[^)]*\)/g)].map((m) => m[1]),
    ...[...body.matchAll(/\]\(([^)<\s]+)[^)]*\)/g)].map((m) => m[1]),
  ]
  const found = []
  for (let t of targets) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(t)) continue
    try { t = decodeURIComponent(t) } catch {}
    t = t.split("#")[0].trim()
    const ext = path.extname(t).toLowerCase()
    if (!ext || ext === ".md") continue
    const hit =
      byPath.get(norm(path.normalize(path.join(path.dirname(note), t)))) ??
      byPath.get(norm(path.normalize(t))) ??
      byName.get(norm(path.basename(t)))
    if (hit && !hit.endsWith(".md")) found.push(hit)
  }
  return found
}

const notes = []
const drafts = []
const wanted = new Map() // Pfad auf der Website -> Pfad im Vault
for (const f of files.filter((f) => f.toLowerCase().endsWith(".md"))) {
  const text = fs.readFileSync(path.join(VAULT, f), "utf8")
  if (!isPublic(text)) continue
  if (isDraft(text)) {
    drafts.push(f)
    continue
  }
  notes.push(f)
  wanted.set(target(f), f)
  for (const a of attachments(f, text)) wanted.set(target(a), a)
}

const before = new Set(fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : [])
const managed = []
let copied = 0
for (const f of [...wanted.keys()].sort()) {
  const src = path.join(VAULT, wanted.get(f))
  const dst = path.join(CONTENT, f)
  const exists = fs.existsSync(dst)
  const same = exists && fs.readFileSync(src).equals(fs.readFileSync(dst))
  if (exists && !same && !before.has(f)) {
    console.warn(`! Übersprungen, in content liegt schon eine eigene Datei: ${f}`)
    continue
  }
  managed.push(f)
  if (same) continue
  console.log(`+ ${f}`)
  copied++
  if (!probe) {
    fs.mkdirSync(path.dirname(dst), { recursive: true })
    fs.copyFileSync(src, dst)
  }
}

// Entfernt nur Dateien, die dieses Skript früher selbst kopiert hat.
let removed = 0
for (const f of before) {
  if (wanted.has(f)) continue
  console.log(`- ${f}`)
  removed++
  if (!probe) {
    fs.rmSync(path.join(CONTENT, f), { force: true })
    let d = path.dirname(path.join(CONTENT, f))
    while (d !== CONTENT && d.startsWith(CONTENT) && fs.existsSync(d) && !fs.readdirSync(d).length) {
      fs.rmdirSync(d)
      d = path.dirname(d)
    }
  }
}
if (!probe) fs.writeFileSync(MANIFEST, JSON.stringify(managed, null, 2) + "\n")

for (const f of drafts) console.log(`~ Entwurf, bleibt privat: ${f}`)
console.log(
  `${probe ? "[Probe] " : ""}${notes.length} Notizen und ${wanted.size - notes.length} Anhänge mit #${TAG}: ` +
    `${copied} neu/geändert, ${removed} entfernt.`,
)
