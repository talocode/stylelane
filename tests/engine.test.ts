import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { generateConstitution, checkAgainstRules } from '../src/engine.js'

describe('stylelane', () => {
  it('generates markdown constitution', () => {
    const r = generateConstitution({ projectName: 'Demo', language: 'python' })
    assert.match(r.markdown, /Demo/)
    assert.match(r.skillMarkdown, /name:/)
  })

  it('flags forbidden patterns', () => {
    const r = checkAgainstRules({ text: 'eval(x)', forbid: ['eval('] })
    assert.equal(r.ok, false)
  })
})
