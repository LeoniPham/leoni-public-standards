# LEONI Public Standards

[![Daily standards check](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml/badge.svg?branch=main)](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

[Latest report](STATUS.md) · [Previous reports](https://github.com/LeoniPham/leoni-public-standards/commits/main/STATUS.md) · [Run history](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

**55 references** for people who build and test AI-assisted workflows. The daily report covers 25 sources. The other 30 are grouped by priority for manual review. Each entry links to its publisher and poses a practical question. **Every change requires review before adoption.**

| Review method | Browse by topic | Data |
| --- | --- | --- |
| [Daily monitoring](#daily-monitoring) · 25 | Common tools, 3D exchange, human modelling and specialist references | [catalogue.json](catalogue.json) |
| [Manual review](#manual-review) · 30 | [Essential](#priority-1--essential) · [Technical and operational](#priority-2--technical-and-operational) · [Professional disciplines](#priority-3--professional-disciplines) | [manual-references.json](manual-references.json) |

## Daily monitoring

The monitor records upstream changes for these 25 sources. It has no connection to live project files or operating instructions.

### P1 · Common standards and tools

| Source | What to check |
| --- | --- |
| [AGENTS.md](https://agents.md/) | Can an agent find the instructions for the repository and the specific directory it is working in? |
| [Agent Skills](https://agentskills.io/specification) | Does a skill declare its purpose and link to the resources it needs? |
| [JSON Schema](https://json-schema.org/specification) | Does a project record flag missing fields before work starts? |
| [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28) | Do a client and a tool server agree on a protocol version? |
| [OpenAI Plugins](https://github.com/openai/plugins) · [Google Drive example](https://github.com/openai/plugins/tree/main/plugins/google-drive) | Can a reviewer identify the skills and app connections a package requires? |
| [Plugin Eval](https://github.com/openai/plugins/tree/main/plugins/plugin-eval) | Does removing repeated instructions reduce a sample skill's size while preserving its required steps? |

### P1 · 3D exchange, drawings and integrations

| Source | What to check |
| --- | --- |
| [Khronos glTF](https://github.com/KhronosGroup/glTF) | Do scale, axes and material extensions survive a GLB round trip? |
| [OpenPBR](https://github.com/AcademySoftwareFoundation/OpenPBR) | Does the same test material retain its roughness, base colour and metalness across renderers? |
| [SketchUp release notes](https://help.sketchup.com/en/release-notes) | Which import, export and drawing checks need to run again after a desktop update? |
| [LayOut dimensions](https://help.sketchup.com/en/layout/marking-dimensions) | When a model length changes, does the linked dimension still measure the intended endpoints? |
| [SketchUp GLB export](https://help.sketchup.com/en/sketchup/working-gltf-files) | Does a SketchUp export open in Blender with the expected units, orientation, geometry and textures? |
| [Google Antigravity MCP](https://antigravity.google/docs/mcp/) | Does a sample connection expose only the intended tools? |
| [Meshy API deprecations](https://docs.meshy.ai/en/api/deprecations) | Which models or parameters need a replacement test before their retirement date? |

### P1 · Human modelling, computer vision and biomechanics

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

### P2 · Specialist references

| Source | What to check |
| --- | --- |
| [Agents SDK for Python](https://github.com/openai/openai-agents-python) | When a paused task resumes, does its pending approval still belong to the correct agent? |
| SketchUp [tags](https://help.sketchup.com/en/sketchup/controlling-visibility-tags) and [scenes](https://help.sketchup.com/en/sketchup/creating-scenes) | Does each scene retain its intended visibility after reopening a sample model? |
| [Blender](https://github.com/blender/blender) · source mirror | After a scripted render and glTF round trip, does an imported model retain its scale, orientation and materials? |
| [Physical Engineering](https://github.com/openai/community-plugins/tree/main/plugins/physical-engineering) · preview | Which clearance tests need to be repeated after an assembly changes? |

For Blender, the report tracks the official source mirror. A revision identifies a development snapshot. Check the [Blender downloads page](https://www.blender.org/download/) for stable builds.

## Manual review

These 30 references sit outside the daily report. Check the relevant publisher when a version, use case, jurisdiction or licence changes. Priority indicates the review order. It does not grant permission to use a method or certify a result.

The four entries marked **†** were identified from publisher search extracts only. Read the current full guidance before relying on those details.

### Priority 1 · Essential

| Source | What to check |
| --- | --- |
| [Google Drive · File identity](https://developers.google.com/workspace/drive/api/reference/rest/v3/files) | Can you distinguish two files with the same name by ID and parent, then verify the version and any available checksum? |
| [Google Drive · Listing files](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list) | Does the inventory include the last page and flag an incomplete search before anyone relies on the count? |
| [Google Drive · Revisions](https://developers.google.com/workspace/drive/api/guides/manage-revisions) | Can you retrieve the intended revision of a sample file and confirm its contents before relying on version history? |
| [Google Drive · Trash and restore](https://developers.google.com/workspace/drive/api/guides/delete) | Can you recover a disposable test file from the trash and verify its identity, location and contents? |
| [LayOut · Templates](https://help.sketchup.com/en/layout/creating-template-layout) | Does a new document inherit the intended paper size, title block and page settings without carrying over sample project details? |
| [LayOut · Scrapbooks](https://help.sketchup.com/en/layout/working-scrapbooks-reusable-entities) | Does a symbol inserted from a scrapbook retain its expected size and appearance in an exported sheet? |
| [LayOut · Model references](https://help.sketchup.com/en/layout/managing-model-references) | After updating a linked model, do all affected viewports show the new geometry and retain their intended views? |
| [Wix Editor · Page permissions](https://support.wix.com/en/article/wix-editor-applying-page-permissions) | Can the intended audience open a restricted sample page while signed-out visitors are turned away? |
| [Wix Velo · Authorisation](https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/authorization/about-authorization) | Does the backend enforce the required role for a sample operation even when the page hides the control? |
| [OWASP · Authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Does each protected resource deny access by default and allow only the actions granted to the test user? |

### Priority 2 · Technical and operational

| Source | What to check |
| --- | --- |
| [GitHub · Commit comments](https://docs.github.com/en/rest/commits/comments) | Can you trace a review comment to its author, exact commit and most recent edit? |
| [GitHub Actions · Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) | Which events and paths start a job, and does each job have only the permissions it needs? |
| [Google Antigravity · Swarm (preview)](https://antigravity.google/docs/swarm/) | Can the coordinator identify each worker’s assignment, result and unresolved work before combining the results? |
| [Blender · File compatibility](https://developer.blender.org/docs/handbook/guidelines/compatibility_handling_for_blend_files/) **†** | When a copy of a .blend file is opened in the target version, which data or features change? |
| [LayOut · Perspective and scale](https://help.sketchup.com/en/layout/perspective-and-scale) | Is the view suitable for a scaled drawing, and does a known length print at the intended scale? |
| [SketchUp for iPad · Scan-to-Design (Labs)](https://help.sketchup.com/en/sketchup-ipad/scan-design-sketchup-labs) | Do the captured room dimensions and openings agree with independent measurements? |
| [CloudCompare · Align](https://www.cloudcompare.org/doc/wiki/index.php/Align) | After matching point pairs, how far do independent check points fall from their known positions? |
| [QGIS 3.44 · Georeferencer](https://docs.qgis.org/3.44/en/docs/user_manual/managing_data_source/georeferencer.html) | Do known points outside the control set land in the expected positions in the target coordinate system? |
| [PostGIS · ST_Distance](https://www.postgis.net/docs/ST_Distance.html) | For two test geometries in the same projected coordinate system, does the minimum separation match the known gap in the expected units? |
| [SketchUp · Match Photo](https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo) | Do the model axes and a known dimension agree with the photograph before you infer other geometry? |

### Priority 3 · Professional disciplines

| Source | What to check |
| --- | --- |
| [Planning Victoria · Planning property report](https://www.planning.vic.gov.au/planning-schemes/planning-property-report) **†** | Does the report identify the right parcel and the zones and overlays to check against the current planning scheme? |
| [Planning Victoria · Small second homes](https://www.planning.vic.gov.au/guides-and-resources/guides/all-guides/residential-development/small-second-dwellings) **†** | Which site conditions and local controls need checking before drawing a conclusion about permits? |
| [Land Use Victoria · Property and land titles](https://www.land.vic.gov.au/land-registration/for-individuals/property-and-land-titles-information) **†** | Which title, plan and registered instruments are needed to check the parcel and its restrictions? |
| [Victoria Health · Registered premises](https://www.health.vic.gov.au/infectious-diseases/information-for-registered-premises-and-environmental-health-officers) | Which premises category applies, and which hygiene and registration questions need confirmation with the relevant authority? |
| [Blum Australia · Cabinet Configurator](https://www.blum.com/au/en/services/planning-construction-product-selection/cabinet-configurator/) | For a supported cabinet, do the specified fittings fit without collisions throughout the opening range? |
| [OpenCutList · Parts List](https://docs.opencutlist.org/features/parts/parts-list) | Do part counts, materials and thicknesses reconcile with a cabinet of known construction? |
| [OpenCutList · Estimate](https://docs.opencutlist.org/features/parts/report) | Can you reproduce the estimated cost and weight from a sample parts list, unit prices and material properties? |
| [Austroads · Geometric design (AGRD03-26)](https://austroads.gov.au/publications/road-design/agrd03) | Which alignment, grade and cross-section criteria need checking for the road type and local authority? |
| [Austroads · Road drainage (AGRD05A-24)](https://austroads.gov.au/publications/road-design/agrd05a) | Can a reviewer trace surface runoff to the drainage network and identify which design assumptions need confirmation? |
| [Meta · SAM 3D Body](https://github.com/facebookresearch/sam-3d-body) | Do the code and model terms permit the intended use, and can the selected checkpoint reproduce a known synthetic pose? |

For planning, health and engineering work, confirm the applicable edition, local requirements and professional review. Check access and reuse terms separately for standards, software, datasets and model weights.

## Reading the daily report

GitHub Actions runs at **9 am Melbourne time** each day, including daylight saving, and when `catalogue.json`, the monitor, its tests or the workflow changes on `main`. GitHub can delay scheduled jobs. Maintainers can also select **Run workflow** in [Actions](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml). Check the date of the latest report if the schedule seems to have stopped. GitHub may [pause scheduled workflows after 60 days without repository activity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

| Result | Meaning |
| --- | --- |
| Baseline | The first successful observation for a source. |
| Unchanged | The monitored files, versions or page details still match the previous observation. |
| Changed | Review the listed differences. A new upstream commit by itself does not establish a new release. |
| Unavailable | The check could not verify this source. The previous verified values remain visible. The workflow signals a failure and retries at the next run. |

The [daily catalogue](catalogue.json) records the reference selected for monitoring, the paths to check and licence notes. The [observation log](state.json) records the last successful measurements and the 30 most recent changes. Git history retains earlier reports. For the full list, combine the two JSON arrays by unique `id`. Only entries in `catalogue.json` have daily checks. The questions above are for human review. Monitoring does not run external projects or certify their behaviour.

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
