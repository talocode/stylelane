# StyleLane

**Repo constitution / engineering taste packs** for AI coding agents — constraints that stick as the codebase grows.

Part of **[Talocode](https://talocode.site)**. Hosted at `/v1/stylelane/*`.

| | |
|--|--|
| **npm** | `npm install @talocode/stylelane` |
| **Cloud** | `https://api.talocode.site/v1/stylelane/*` |

## Why StyleLane?

Agents ignore house style, invent deps, and over-abstract. StyleLane generates a **markdown constitution** + SKILL.md pack agents can load before coding.

## Usage

```ts
import { generateConstitution, checkAgainstRules } from '@talocode/stylelane'

const pack = generateConstitution({
  projectName: 'SearchLane',
  language: 'typescript',
  testCommand: 'npm test',
})
// pack.markdown, pack.skillMarkdown
```

## Credits

| Action | Credits |
|--------|---------|
| generate | 10 |
| check | 3 |

## Talocode ecosystem

| Project | What it is |
|---------|------------|
| **[VerifyLane](https://github.com/talocode/verifylane)** | Deterministic verification for agent code |
| **[TraceLane](https://github.com/talocode/tracelane)** | Agent run / span tracing |
| **[HandoffLane](https://github.com/talocode/handofflane)** | Schema handoff validation |
| **[StyleLane](https://github.com/talocode/stylelane)** | Repo constitution / taste packs |
| **[SearchLane](https://github.com/talocode/searchlane)** | Agent web search & research |
| **[Tera](https://github.com/talocode/tera)** | AI chat / writing / coding API |
| **[Codra](https://github.com/talocode/codra)** | Coding agent |
| **[StackLane](https://github.com/talocode/stacklane)** | Cloud keys, credits, spend caps |
| **[GateLane](https://github.com/talocode/gatelane)** | MCP gateway |
| **[Agent Browser](https://github.com/talocode/agent-browser)** | Browser automation |

More: [github.com/talocode](https://github.com/talocode) · [talocode.site](https://talocode.site) · [docs.talocode.site](https://docs.talocode.site)

## License

MIT © Talocode

