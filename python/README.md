# StyleLane (Python)

**Repo constitution / engineering taste packs** for AI coding agents — constraints that stick as codebases grow.

Part of **[Talocode](https://talocode.site)**. Hosted at `/v1/stylelane/*`.

| | |
|--|--|
| **Package** | `pip install talocode-stylelane` |
| **Import** | `from stylelane import StyleLaneClient` |
| **npm** | `@talocode/stylelane` |
| **Repo** | [github.com/talocode/stylelane](https://github.com/talocode/stylelane) |
| **License** | MIT |

## Why StyleLane?

Agents ignore house style, invent deps, and over-abstract. StyleLane generates a markdown constitution + SKILL.md pack.

## Install

```bash
pip install -U talocode-stylelane
```

## Quickstart

```python
import os
from stylelane import StyleLaneClient

c = StyleLaneClient(api_key=os.environ["TALOCODE_API_KEY"])
pack = c.generate(project_name="SearchLane", language="typescript", test_command="npm test")
print(pack["markdown"][:400])
```

## Credits

| Action | Credits |
|--------|---------|
| generate | 10 |
| check | 3 |

## Talocode ecosystem

| Project | Role |
|---------|------|
| **[StyleLane](https://github.com/talocode/stylelane)** | This package |
| **[VerifyLane](https://github.com/talocode/verifylane)** | Deterministic verification |
| **[Codra](https://github.com/talocode/codra)** | Coding agent |
| **[Skills](https://github.com/talocode/skills)** | Skill packs |
| **[StackLane](https://github.com/talocode/stacklane)** | Cloud control plane |

More: [github.com/talocode](https://github.com/talocode) · [docs.talocode.site](https://docs.talocode.site)

## License

MIT © Talocode
