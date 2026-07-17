#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
import { generateConstitution, checkAgainstRules, getStyleLanePricing, STYLELANE_VERSION } from './engine.js'

const cmd = process.argv[2]
function flag(n: string) {
  const i = process.argv.indexOf(n)
  return i >= 0 ? process.argv[i + 1] : undefined
}

try {
  if (cmd === 'pricing') console.log(JSON.stringify(getStyleLanePricing(), null, 2))
  else if (cmd === 'generate') {
    const r = generateConstitution({
      projectName: flag('--name') || 'project',
      language: flag('--language') || 'typescript',
      testCommand: flag('--test'),
    })
    const out = flag('--out')
    if (out) writeFileSync(out, r.markdown)
    console.log(out ? `Wrote ${out}` : r.markdown)
  } else if (cmd === 'check') {
    const text = flag('--text') || ''
    console.log(JSON.stringify(checkAgainstRules({ text }), null, 2))
  } else {
    console.log(`stylelane ${STYLELANE_VERSION}
  stylelane pricing
  stylelane generate --name myapp --language typescript [--out CONSTITUTION.md]
  stylelane check --text "..."`)
  }
} catch (e) {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
}
