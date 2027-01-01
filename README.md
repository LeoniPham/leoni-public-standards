# LEONI Public Standards

[![Daily standards check](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml/badge.svg?branch=main)](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

[Latest report](STATUS.md) · [Machine-readable catalogue](catalogue.json) · [Previous reports](https://github.com/LeoniPham/leoni-public-standards/commits/main/STATUS.md) · [Run history](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

This catalogue follows ten public references for people who build and test AI-assisted workflows. It links to the publishers, records what changed and gives each reference a practical test. **Every change requires review before adoption.** The monitor has no connection to live project files or operating instructions.

## P1 · Common standards and tools

| Source | What to check |
| --- | --- |
| [AGENTS.md](https://agents.md/) | Can an agent find the instructions for the repository and the specific directory it is working in? |
| [Agent Skills](https://agentskills.io/specification) | Does a skill declare its purpose and link to the resources it needs? |
| [JSON Schema](https://json-schema.org/specification) | Does a project record flag missing fields before work starts? |
| [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28) | Do a client and a tool server agree on a protocol version? |
| [OpenAI Plugins](https://github.com/openai/plugins) · [Google Drive example](https://github.com/openai/plugins/tree/main/plugins/google-drive) | Can a reviewer identify the skills and app connections a package requires? |
| [Plugin Eval](https://github.com/openai/plugins/tree/main/plugins/plugin-eval) | Does removing repeated instructions reduce a sample skill's size while preserving its required steps? |

## P2 · Specialist references

| Source | What to check |
| --- | --- |
| [Agents SDK for Python](https://github.com/openai/openai-agents-python) | When a paused task resumes, does its pending approval still belong to the correct agent? |
| SketchUp [tags](https://help.sketchup.com/en/sketchup/controlling-visibility-tags) and [scenes](https://help.sketchup.com/en/sketchup/creating-scenes) | Does each scene retain its intended visibility after reopening a sample model? |
| [Blender](https://github.com/blender/blender) · source mirror | After a scripted render and glTF round trip, does an imported model retain its scale, orientation and materials? |
| [Physical Engineering](https://github.com/openai/community-plugins/tree/main/plugins/physical-engineering) · preview | Which clearance tests need to be repeated after an assembly changes? |

For Blender, the report tracks the official source mirror. A revision identifies a development snapshot. Check the [Blender downloads page](https://www.blender.org/download/) for stable builds.

## Reading the daily report

GitHub Actions runs at **9 am Melbourne time** each day, including daylight saving, and when the catalogue or monitor changes on `main`. GitHub can delay scheduled jobs. Maintainers can also select **Run workflow** in [Actions](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml). Check the date of the latest report if the schedule seems to have stopped. GitHub may [pause scheduled workflows after 60 days without repository activity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

| Result | Meaning |
| --- | --- |
| Baseline | The first successful observation for a source. |
| Unchanged | The watched files, folders, release and version fields still match the previous observation. |
| Changed | Review the listed differences. A new upstream commit by itself does not establish a new release. |
| Unavailable | The check could not verify this source. The previous verified values remain visible. The workflow signals a failure and retries at the next run. |

The [catalogue](catalogue.json) records the reference selected for review, the paths to check and licence notes. The [observation log](state.json) records the last successful measurements and the 30 most recent changes. Git history retains earlier reports. The check uses public GitHub metadata, package version and licence declarations, and the revision dates on two SketchUp articles. Dates can miss unannounced edits. The example tests above are for human evaluation. The daily job checks for updates and does not run external projects or certify their behaviour.

## Reproduce the checks

Use Node.js 22 or newer from the repository root. The monitor has no package dependencies.

```sh
node --test monitor.test.mjs
node monitor.mjs
```

The tests use local examples. The second command queries the public sources and writes `STATUS.md` and `state.json` locally. Exit code 2 indicates a partial report. An optional `GH_TOKEN` is sent only to the GitHub API. The hosted check uses a temporary read-only token. A separate publishing job stages the two report files for a commit in this repository.

## Source rights and scope

Follow the original publisher's terms before reusing material. Licence notes describe the checked scope. Different terms may apply to documentation, code, assets or individual plugins in the same repository. The catalogue publishes links and metadata. It does not redistribute upstream packages, copy project data or install new rules.
