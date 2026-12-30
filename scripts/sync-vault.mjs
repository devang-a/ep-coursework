#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SITE_ROOT = path.resolve(__dirname, "..")
const CONTENT_DIR = path.join(SITE_ROOT, "content")
const DEFAULT_VAULT =
  "/Users/devangagarwal/Downloads/Important Documents/NITC EP/EP COURSEWORK"
const VAULT_DIR = process.env.EP_VAULT_PATH || DEFAULT_VAULT
const COURSES_SRC = path.join(VAULT_DIR, "01 Courses")

if (!fs.existsSync(COURSES_SRC)) {
  console.error(`ERROR: Courses directory not found at: ${COURSES_SRC}`)
  process.exit(1)
}

// Clear content/ cleanly so deleted/renamed notes don't linger
fs.rmSync(CONTENT_DIR, { recursive: true, force: true })
fs.mkdirSync(CONTENT_DIR, { recursive: true })

let copiedCount = 0

function transformMarkdown(raw) {
  // Rewrite vault-rooted course wikilinks [[01 Courses/...]] -> [[...]]
  // since 01 Courses/ is promoted to content/ root on the web site.
  return raw.replace(/\[\[01 Courses\//g, "[[")
}

function copyCourses(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true })
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue
    const srcPath = path.join(srcDir, entry.name)
    const destPath = path.join(destDir, entry.name)

    if (entry.isDirectory()) {
      copyCourses(srcPath, destPath)
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const content = transformMarkdown(fs.readFileSync(srcPath, "utf8"))
      fs.writeFileSync(destPath, content, "utf8")
      copiedCount++
    }
  }
}

copyCourses(COURSES_SRC, CONTENT_DIR)

// Promote "00 Courses.md" to site homepage (index.md) with Home & 00 Courses aliases
const coursesIndexPath = path.join(CONTENT_DIR, "00 Courses.md")
if (fs.existsSync(coursesIndexPath)) {
  let homeMd = fs.readFileSync(coursesIndexPath, "utf8")
  // Drop the vault-internal "Conventions" section from the public homepage
  homeMd = homeMd.replace(/\n## Conventions[\s\S]*$/m, "\n")
  // Inject title + aliases into frontmatter so [[Home]] and [[00 Courses]] resolve here
  if (homeMd.startsWith("---\n")) {
    homeMd = homeMd.replace(
      /^---\n/,
      `---\ntitle: NITC EP Coursework\naliases:\n  - Home\n  - 00 Courses\n`,
    )
  } else {
    homeMd = `---\ntitle: NITC EP Coursework\naliases:\n  - Home\n  - 00 Courses\n---\n\n${homeMd}`
  }
  fs.writeFileSync(path.join(CONTENT_DIR, "index.md"), homeMd, "utf8")
  fs.unlinkSync(coursesIndexPath)
}

console.log(`Synced ${copiedCount} course markdown notes from "${COURSES_SRC}" -> "${CONTENT_DIR}"`)
