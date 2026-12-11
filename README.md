# Interaction Craft

Reusable agent skills for making interactions feel responsive, clear, and reliable.

| Skill | Use it for |
| --- | --- |
| [interaction-craft](skills/interaction-craft/SKILL.md) | Turn 12 concepts from game feel, product UX, and concurrency into concrete changes and acceptance checks. |
| [quadra-interface-craft](skills/quadra-interface-craft/SKILL.md) | Review desktop product flows using Quadra's design language, with references to Benji Taylor's public work. |

## Quadra Interface Guidebook

The interactive Quadra Interface Guidebook (61+ modular SVGs, icon & motion lab, and Q-001 3D Studio) now lives at [quadracomputer.xyz/guidebook](https://quadracomputer.xyz/guidebook/) ([3D Studio](https://quadracomputer.xyz/guidebook/3d)).

## Install

```sh
npx skills add madebyshun/interaction-craft --skill interaction-craft
npx skills add madebyshun/interaction-craft --skill quadra-interface-craft
```

In Claude Code, try `/interaction-craft Review our search flow and verify keyboard interaction.`
In Codex, try `Use $interaction-craft to reduce perceived latency in our upload flow.`

You can also copy a skill folder into `.claude/skills/` or `.agents/skills/` in your project.

## Benji Taylor's Stageshow

Install Benji's original skill directly from its upstream repository.

```sh
npx skills add benjitaylor/skills --skill stageshow
```

[Stageshow](https://benji.org/stageshow) covers small animated product demos. [Family Values](https://benji.org/family-values) and [Liveline](https://benji.org/liveline) are further references for focused flows and responsive motion.
