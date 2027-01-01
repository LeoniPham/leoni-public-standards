# LEONI Public Standards

[![Daily standards check](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml/badge.svg?branch=main)](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

[Latest report](STATUS.md) · [Machine-readable catalogue](catalogue.json) · [Previous reports](https://github.com/LeoniPham/leoni-public-standards/commits/main/STATUS.md) · [Run history](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

This catalogue follows 25 public references for people who build and test AI-assisted workflows. It links to the publishers, records what changed and gives each reference a practical test. **Every change requires review before adoption.** The monitor has no connection to live project files or operating instructions.

## P1 · Common standards and tools

| Source | What to check |
| --- | --- |
| [AGENTS.md](https://agents.md/) | Can an agent find the instructions for the repository and the specific directory it is working in? |
| [Agent Skills](https://agentskills.io/specification) | Does a skill declare its purpose and link to the resources it needs? |
| [JSON Schema](https://json-schema.org/specification) | Does a project record flag missing fields before work starts? |
| [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28) | Do a client and a tool server agree on a protocol version? |
| [OpenAI Plugins](https://github.com/openai/plugins) · [Google Drive example](https://github.com/openai/plugins/tree/main/plugins/google-drive) | Can a reviewer identify the skills and app connections a package requires? |
| [Plugin Eval](https://github.com/openai/plugins/tree/main/plugins/plugin-eval) | Does removing repeated instructions reduce a sample skill's size while preserving its required steps? |

## P1 · 3D exchange, drawings and integrations

| Source | What to check |
| --- | --- |
| [Khronos glTF](https://github.com/KhronosGroup/glTF) | Do scale, axes and material extensions survive a GLB round trip? |
| [OpenPBR](https://github.com/AcademySoftwareFoundation/OpenPBR) | Does the same test material retain its roughness, base colour and metalness across renderers? |
| [SketchUp release notes](https://help.sketchup.com/en/release-notes) | Which import, export and drawing checks need to run again after a desktop update? |
| [LayOut dimensions](https://help.sketchup.com/en/layout/marking-dimensions) | When a model length changes, does the linked dimension still measure the intended endpoints? |
| [SketchUp GLB export](https://help.sketchup.com/en/sketchup/working-gltf-files) | Does a SketchUp export open in Blender with the expected units, orientation, geometry and textures? |
| [Google Antigravity MCP](https://antigravity.google/docs/mcp/) | Does a sample connection expose only the intended tools? |
| [Meshy API deprecations](https://docs.meshy.ai/en/api/deprecations) | Which models or parameters need a replacement test before their retirement date? |

## P1 · Human modelling, computer vision and biomechanics

| Source | What to check |
| --- | --- |
| [Humanoit](https://github.com/azakhary/humanoit) | Can the editor reopen a sample character and preserve its controls, rig and exported pose? |
| [MediaPipe](https://github.com/google-ai-edge/mediapipe) | Do landmark order, visibility and timestamps remain consistent on a synthetic sequence? |
| [OpenCV](https://github.com/opencv/opencv) | Does a known test clip retain frame order, colour and timing when read through Python? |
| [MuSkeMo](https://github.com/PashavanBijlert/MuSkeMo) | Do segment axes, joint positions and muscle paths survive a Blender or add-on update? |
| [Anny](https://github.com/naver/anny) | Do fixed parameters reproduce the same dimensions, joint locations and mesh topology? |
| [MPFB2](https://github.com/makehumancommunity/mpfb2) | Does rebuilding a base mesh preserve its shape targets, bone weights and export scale? |
| [SMPL-X](https://smpl-x.is.tue.mpg.de/) | Which integration or licence changes affect the model, software or exported bodies? |
| [Meta MHR (Momentum Human Rig)](https://github.com/facebookresearch/MHR) | After GLB export to Blender, how closely do joint positions, skin deformation and facial expressions match the original poses? |

A public link gives reviewers a place to check the terms for each component. Confirm rights to code, model data and exported assets separately before reuse.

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
| Unchanged | The monitored files, versions or page details still match the previous observation. |
| Changed | Review the listed differences. A new upstream commit by itself does not establish a new release. |
| Unavailable | The check could not verify this source. The previous verified values remain visible. The workflow signals a failure and retries at the next run. |

The [catalogue](catalogue.json) records the reference selected for review, the paths to check and licence notes. The [observation log](state.json) records the last successful measurements and the 30 most recent changes. Git history retains earlier reports. The questions above are for human review. Monitoring does not run external projects or certify their behaviour.

### What triggers a review

- **GitHub sources** use the listed paths, package metadata and release tags where applicable. For glTF, the monitor follows the specification, Khronos extensions, README and licence files. The GitHub release feed still lists a legacy draft. The report labels the reference specification separately from the observed commit.
- **Humanoit and Anny** also track the editor package version and the newest numbered changelog entry respectively. These values describe the source snapshot. A GitHub release, when available, is shown separately.
- **SMPL-X** compares the public [project page](https://smpl-x.is.tue.mpg.de/), [model licence](https://smpl-x.is.tue.mpg.de/modellicense.html) and [body licence](https://smpl-x.is.tue.mpg.de/bodylicense.html) separately. The report identifies the page that changed. If any page is unavailable, the check keeps the last complete set. The monitor never signs in or downloads model files.
- **SketchUp Desktop** compares the complete set of published versions, including patches to older series. The table displays the highest version listed.
- **SketchUp and LayOut help** use the publisher's revision dates for tags, scenes, dimensions and GLB export. Edits that leave the date unchanged may go undetected.
- **Google Antigravity and Meshy** use a SHA-256 fingerprint of the [MCP guide in Markdown](https://antigravity.google/docs/mcp.md) and the visible deprecation notice text respectively. The report shows the first 12 characters for comparison. A changed fingerprint prompts a review of the linked page. The observation log contains no copies of the articles.

## Reproduce the checks

Use Node.js 22 or newer from the repository root. The monitor has no package dependencies.

```sh
node --test monitor.test.mjs
node monitor.mjs
```

The tests use local examples. The second command queries the public sources and writes `STATUS.md` and `state.json` locally. Exit code 2 indicates a partial report. An optional `GH_TOKEN` is sent only to the GitHub API. The hosted check uses a temporary read-only token. A separate publishing job stages the two report files for a commit in this repository.

## Source rights and scope

Follow the original publisher's terms before reusing material. Licence notes describe the checked scope. Different terms may apply to documentation, code, assets or individual plugins in the same repository. The catalogue publishes links and metadata. It does not redistribute upstream packages, copy project data or install new rules.
