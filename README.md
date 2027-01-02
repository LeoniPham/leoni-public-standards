# LEONI Public Standards

[![Daily standards check](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml/badge.svg?branch=main)](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

[Latest report](STATUS.md) · [Previous reports](https://github.com/LeoniPham/leoni-public-standards/commits/main/STATUS.md) · [Run history](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml)

Find **61 public references** by the work you need to do. Each source appears in one of nine sections with a link to its publisher and a practical check.

[Sections](#sections) · [Daily monitoring](#daily-monitoring) · [Manual review](#manual-review) · [Adding a reference](#adding-a-reference) · [Section data](sections.json)

## Sections

| Section | What belongs here | Daily | Manual | Total |
| --- | --- | ---: | ---: | ---: |
| [S01 Management and records](#s01-management-and-records) | Business operations, project governance, information quality, filing, recovery and review history. | 1 | 5 | **6** |
| [S02 AI and automation](#s02-ai-and-automation) | Agent instructions, skills, plugins, workflows, model expansion, training, tuning and evaluation. | 5 | 8 | **13** |
| [S03 Software and security](#s03-software-and-security) | Software interfaces, integrations, web services, permissions, privacy and access control. | 3 | 3 | **6** |
| [S04 Planning and compliance](#s04-planning-and-compliance) | Land use, property rights, permits, regulations, public health and safety obligations. | 0 | 4 | **4** |
| [S05 Survey and spatial data](#s05-survey-and-spatial-data) | Site capture, measurements, coordinate systems, mapping and spatial analysis. | 0 | 5 | **5** |
| [S06 Design and documentation](#s06-design-and-documentation) | Design methods, authoring tools, model organisation, drawings, specifications and issue sets. | 3 | 4 | **7** |
| [S07 Visualisation and media](#s07-visualisation-and-media) | 3D exchange, materials, rendering, photography, video, sound and presentations. | 4 | 1 | **5** |
| [S08 Science and simulation](#s08-science-and-simulation) | Computer vision, human modelling, motion, biomechanics, experiments and predictive models. | 8 | 1 | **9** |
| [S09 Engineering and production](#s09-engineering-and-production) | Infrastructure, physical systems, construction, fabrication, procurement and cost estimates. | 1 | 5 | **6** |
| **All sections** | | **25** | **36** | **61** |

**How to read an entry.** P1, P2 and P3 give the review priority within each list. Daily means the monitor checks for upstream changes. Manual means a reader checks the publisher when the use, version, jurisdiction or terms change. **Every change requires review before adoption.**

The four entries marked **†** were identified from publisher search extracts only. Read the current full guidance before relying on those details.

## S01 Management and records

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-json-schema"></a>[JSON Schema](https://json-schema.org/specification) | Data quality | P1 · Daily | Does a project record flag missing fields before work starts? |
| <a name="ref-drive-file-identity"></a>[Google Drive · File identity](https://developers.google.com/workspace/drive/api/reference/rest/v3/files) | File control | P1 · Manual | Can you distinguish two files with the same name by ID and parent, then verify the version and any available checksum? |
| <a name="ref-drive-files-list"></a>[Google Drive · Listing files](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list) | File control | P1 · Manual | Does the inventory include the last page and flag an incomplete search before anyone relies on the count? |
| <a name="ref-drive-revisions"></a>[Google Drive · Revisions](https://developers.google.com/workspace/drive/api/guides/manage-revisions) | File control | P1 · Manual | Can you retrieve the intended revision of a sample file and confirm its contents before relying on version history? |
| <a name="ref-drive-trash-restore"></a>[Google Drive · Trash and restore](https://developers.google.com/workspace/drive/api/guides/delete) | File control | P1 · Manual | Can you recover a disposable test file from the trash and verify its identity, location and contents? |
| <a name="ref-github-commit-comments"></a>[GitHub · Commit comments](https://docs.github.com/en/rest/commits/comments) | Review records | P2 · Manual | Can you trace a review comment to its author, exact commit and most recent edit? |

[Back to sections](#sections)

## S02 AI and automation

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-agents-md"></a>[AGENTS.md](https://agents.md/) | Instructions | P1 · Daily | Can an agent find the instructions for the repository and the specific directory it is working in? |
| <a name="ref-agent-skills"></a>[Agent Skills](https://agentskills.io/specification) | Instructions | P1 · Daily | Does a skill declare its purpose and link to the resources it needs? |
| <a name="ref-plugin-catalogue"></a>[OpenAI Plugins](https://github.com/openai/plugins) · [Google Drive example](https://github.com/openai/plugins/tree/main/plugins/google-drive) | Plugins | P1 · Daily | Can a reviewer identify the skills and app connections a package requires? |
| <a name="ref-plugin-eval"></a>[Plugin Eval](https://github.com/openai/plugins/tree/main/plugins/plugin-eval) | Plugins | P1 · Daily | Does removing repeated instructions reduce a sample skill's size while preserving its required steps? |
| <a name="ref-agents-sdk"></a>[Agents SDK for Python](https://github.com/openai/openai-agents-python) · [Approval guide](https://openai.github.io/openai-agents-python/human_in_the_loop/) | Coordination | P2 · Daily | When a paused task resumes, does its pending approval still belong to the correct agent? |
| <a name="ref-antigravity-swarm"></a>[Google Antigravity · Swarm (preview)](https://antigravity.google/docs/swarm/) | Coordination | P2 · Manual | Can the coordinator identify each worker’s assignment, result and unresolved work before combining the results? |
| <a name="ref-github-actions-workflows"></a>[GitHub Actions · Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) | Workflows | P2 · Manual | Which events and paths start a job, and does each job have only the permissions it needs? |
| <a name="ref-llm-grow"></a>[LLM-Grow](https://github.com/jianzhnie/llm-grow) | Model expansion | P2 · Manual | After increasing model depth or width, how do predictions compare with the original checkpoint before and after distillation? |
| <a name="ref-qube"></a>[QuBE](https://github.com/AhoosAI/qube) | Model expansion | P2 · Manual | After training new blocks on a frozen, quantised base, how do scores change on both the new task and previously learned tasks? |
| <a name="ref-ligo"></a>[LiGO](https://github.com/VITA-Group/LiGO) | Model expansion | P2 · Manual | At the same compute budget, including the cost of learning the growth operator, how does the larger model compare with one trained from scratch? |
| <a name="ref-llamafactory"></a>[LlamaFactory](https://github.com/hiyouga/LlamaFactory) | Training and tuning | P2 · Manual | Can a reviewer reproduce a fine-tuned model’s outputs from the recorded base revision, adapter, prompt template and inference settings? |
| <a name="ref-optuna"></a>[Optuna](https://github.com/optuna/optuna) | Training and tuning | P2 · Manual | With a fixed trial budget, does the configuration selected on validation data beat the baseline on a separate test set? |
| <a name="ref-lm-evaluation-harness"></a>[LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness) | Model evaluation | P2 · Manual | Do the baseline and candidate use the same task versions, prompts, few-shot examples and scoring rules? |

[Back to sections](#sections)

## S03 Software and security

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-mcp"></a>[Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28) | Connections | P1 · Daily | Do a client and a tool server agree on a protocol version? |
| <a name="ref-antigravity-mcp"></a>[Google Antigravity MCP](https://antigravity.google/docs/mcp/) | Connections | P1 · Daily | Does a sample connection expose only the intended tools? |
| <a name="ref-meshy-api"></a>[Meshy API deprecations](https://docs.meshy.ai/en/api/deprecations) | API changes | P1 · Daily | Which models or parameters need a replacement test before their retirement date? |
| <a name="ref-wix-page-permissions"></a>[Wix Editor · Page permissions](https://support.wix.com/en/article/wix-editor-applying-page-permissions) | Access control | P1 · Manual | Can the intended audience open a restricted sample page while signed-out visitors are turned away? |
| <a name="ref-wix-velo-authorization"></a>[Wix Velo · Authorisation](https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/authorization/about-authorization) | Access control | P1 · Manual | Does the backend enforce the required role for a sample operation even when the page hides the control? |
| <a name="ref-owasp-authorization"></a>[OWASP · Authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Access control | P1 · Manual | Does each protected resource deny access by default and allow only the actions granted to the test user? |

[Back to sections](#sections)

## S04 Planning and compliance

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-victoria-planning-report"></a>[Planning Victoria · Planning property report](https://www.planning.vic.gov.au/planning-schemes/planning-property-report) **†** | Planning | P3 · Manual | Does the report identify the right parcel and the zones and overlays to check against the current planning scheme? |
| <a name="ref-victoria-small-second-homes"></a>[Planning Victoria · Small second homes](https://www.planning.vic.gov.au/guides-and-resources/guides/all-guides/residential-development/small-second-dwellings) **†** | Planning | P3 · Manual | Which site conditions and local controls need checking before drawing a conclusion about permits? |
| <a name="ref-victoria-land-titles"></a>[Land Use Victoria · Property and land titles](https://www.land.vic.gov.au/land-registration/for-individuals/property-and-land-titles-information) **†** | Land records | P3 · Manual | Which title, plan and registered instruments are needed to check the parcel and its restrictions? |
| <a name="ref-victoria-registered-premises"></a>[Victoria Health · Registered premises](https://www.health.vic.gov.au/infectious-diseases/information-for-registered-premises-and-environmental-health-officers) | Public health | P3 · Manual | Which premises category applies, and which hygiene and registration questions need confirmation with the relevant authority? |

[Back to sections](#sections)

## S05 Survey and spatial data

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-sketchup-scan-to-design"></a>[SketchUp for iPad · Scan-to-Design (Labs)](https://help.sketchup.com/en/sketchup-ipad/scan-design-sketchup-labs) | Site capture | P2 · Manual | Do the captured room dimensions and openings agree with independent measurements? |
| <a name="ref-sketchup-match-photo"></a>[SketchUp · Match Photo](https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo) | Site capture | P2 · Manual | Do the model axes and a known dimension agree with the photograph before you infer other geometry? |
| <a name="ref-cloudcompare-align"></a>[CloudCompare · Align](https://www.cloudcompare.org/doc/wiki/index.php/Align) | Alignment | P2 · Manual | After matching point pairs, how far do independent check points fall from their known positions? |
| <a name="ref-qgis-georeferencer"></a>[QGIS 3.44 · Georeferencer](https://docs.qgis.org/3.44/en/docs/user_manual/managing_data_source/georeferencer.html) | Alignment | P2 · Manual | Do known points outside the control set land in the expected positions in the target coordinate system? |
| <a name="ref-postgis-st-distance"></a>[PostGIS · ST_Distance](https://www.postgis.net/docs/ST_Distance.html) | Distance | P2 · Manual | For two test geometries in the same projected coordinate system, does the minimum separation match the known gap in the expected units? |

[Back to sections](#sections)

## S06 Design and documentation

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-sketchup-releases"></a>[SketchUp release notes](https://help.sketchup.com/en/release-notes) | Model authoring | P1 · Daily | Which import, export and drawing checks need to run again after a desktop update? |
| <a name="ref-sketchup"></a>SketchUp [tags](https://help.sketchup.com/en/sketchup/controlling-visibility-tags) and [scenes](https://help.sketchup.com/en/sketchup/creating-scenes) | Model authoring | P2 · Daily | Does each scene retain its intended visibility after reopening a sample model? |
| <a name="ref-layout-templates"></a>[LayOut · Templates](https://help.sketchup.com/en/layout/creating-template-layout) | Drawing resources | P1 · Manual | Does a new document inherit the intended paper size, title block and page settings without carrying over sample project details? |
| <a name="ref-layout-scrapbooks"></a>[LayOut · Scrapbooks](https://help.sketchup.com/en/layout/working-scrapbooks-reusable-entities) | Drawing resources | P1 · Manual | Does a symbol inserted from a scrapbook retain its expected size and appearance in an exported sheet? |
| <a name="ref-layout-model-references"></a>[LayOut · Model references](https://help.sketchup.com/en/layout/managing-model-references) | Linked views | P1 · Manual | After updating a linked model, do all affected viewports show the new geometry and retain their intended views? |
| <a name="ref-layout-perspective-scale"></a>[LayOut · Perspective and scale](https://help.sketchup.com/en/layout/perspective-and-scale) | Linked views | P2 · Manual | Is the view suitable for a scaled drawing, and does a known length print at the intended scale? |
| <a name="ref-layout-dimensions"></a>[LayOut dimensions](https://help.sketchup.com/en/layout/marking-dimensions) | Dimensions | P1 · Daily | When a model length changes, does the linked dimension still measure the intended endpoints? |

[Back to sections](#sections)

## S07 Visualisation and media

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-gltf"></a>[Khronos glTF](https://github.com/KhronosGroup/glTF) | 3D exchange | P1 · Daily | Do scale, axes and material extensions survive a GLB round trip? |
| <a name="ref-sketchup-glb"></a>[SketchUp GLB export](https://help.sketchup.com/en/sketchup/working-gltf-files) | 3D exchange | P1 · Daily | Does a SketchUp export open in Blender with the expected units, orientation, geometry and textures? |
| <a name="ref-openpbr"></a>[OpenPBR](https://github.com/AcademySoftwareFoundation/OpenPBR) | Materials | P1 · Daily | Does the same test material retain its roughness, base colour and metalness across renderers? |
| <a name="ref-blender"></a>[Blender](https://github.com/blender/blender) · source mirror | Production tools | P2 · Daily | After a scripted render and glTF round trip, does an imported model retain its scale, orientation and materials? |
| <a name="ref-blender-blend-compatibility"></a>[Blender · File compatibility](https://developer.blender.org/docs/handbook/guidelines/compatibility_handling_for_blend_files/) **†** | Production tools | P2 · Manual | When a copy of a .blend file is opened in the target version, which data or features change? |

For Blender, the report tracks the official source mirror. A revision identifies a development snapshot. Check the [Blender downloads page](https://www.blender.org/download/) for stable builds.

[Back to sections](#sections)

## S08 Science and simulation

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-opencv"></a>[OpenCV](https://github.com/opencv/opencv) | Computer vision | P1 · Daily | Does a known test clip retain frame order, colour and timing when read through Python? |
| <a name="ref-mediapipe"></a>[MediaPipe](https://github.com/google-ai-edge/mediapipe) | Computer vision | P1 · Daily | Do landmark order, visibility and timestamps remain consistent on a synthetic sequence? |
| <a name="ref-meta-sam-3d-body"></a>[Meta · SAM 3D Body](https://github.com/facebookresearch/sam-3d-body) | Body reconstruction | P3 · Manual | Do the code and model terms permit the intended use, and can the selected checkpoint reproduce a known synthetic pose? |
| <a name="ref-smpl-x"></a>[SMPL-X](https://smpl-x.is.tue.mpg.de/) | Body reconstruction | P1 · Daily | Which integration or licence changes affect the model, software or exported bodies? |
| <a name="ref-mhr"></a>[Meta MHR (Momentum Human Rig)](https://github.com/facebookresearch/MHR) | Body reconstruction | P1 · Daily | After GLB export to Blender, how closely do joint positions, skin deformation and facial expressions match the original poses? |
| <a name="ref-humanoit"></a>[Humanoit](https://github.com/azakhary/humanoit) | Human models | P1 · Daily | Can the editor reopen a sample character and preserve its controls, rig and exported pose? |
| <a name="ref-anny"></a>[Anny](https://github.com/naver/anny) | Human models | P1 · Daily | Do fixed parameters reproduce the same dimensions, joint locations and mesh topology? |
| <a name="ref-mpfb2"></a>[MPFB2](https://github.com/makehumancommunity/mpfb2) | Human models | P1 · Daily | Does rebuilding a base mesh preserve its shape targets, bone weights and export scale? |
| <a name="ref-muskemo"></a>[MuSkeMo](https://github.com/PashavanBijlert/MuSkeMo) | Biomechanics | P1 · Daily | Do segment axes, joint positions and muscle paths survive a Blender or add-on update? |

A public link gives reviewers a place to check the terms for each component. Confirm rights to code, model data and exported assets separately before reuse.

[Back to sections](#sections)

## S09 Engineering and production

| Source | Topic | Review | What to check |
| --- | --- | --- | --- |
| <a name="ref-austroads-road-geometry"></a>[Austroads · Geometric design (AGRD03-26)](https://austroads.gov.au/publications/road-design/agrd03) | Civil engineering | P3 · Manual | Which alignment, grade and cross-section criteria need checking for the road type and local authority? |
| <a name="ref-austroads-road-drainage"></a>[Austroads · Road drainage (AGRD05A-24)](https://austroads.gov.au/publications/road-design/agrd05a) | Civil engineering | P3 · Manual | Can a reviewer trace surface runoff to the drainage network and identify which design assumptions need confirmation? |
| <a name="ref-physical-engineering"></a>[Physical Engineering](https://github.com/openai/community-plugins/tree/main/plugins/physical-engineering) · preview | Assembly | P2 · Daily | Which clearance tests need to be repeated after an assembly changes? |
| <a name="ref-blum-cabinet-configurator"></a>[Blum Australia · Cabinet Configurator](https://www.blum.com/au/en/services/planning-construction-product-selection/cabinet-configurator/) | Assembly | P3 · Manual | For a supported cabinet, do the specified fittings fit without collisions throughout the opening range? |
| <a name="ref-opencutlist-parts"></a>[OpenCutList · Parts List](https://docs.opencutlist.org/features/parts/parts-list) | Fabrication | P3 · Manual | Do part counts, materials and thicknesses reconcile with a cabinet of known construction? |
| <a name="ref-opencutlist-estimate"></a>[OpenCutList · Estimate](https://docs.opencutlist.org/features/parts/report) | Estimating | P3 · Manual | Can you reproduce the estimated cost and weight from a sample parts list, unit prices and material properties? |

For planning, health and engineering work, confirm the applicable edition, local requirements and professional review. Check access and reuse terms separately for standards, software, datasets and model weights.

[Back to sections](#sections)

## Daily monitoring

The [daily catalogue](catalogue.json) supplies 25 sources to the monitor. It has no connection to live project files or operating instructions. Use these shortcuts to find a source by its original review group.

| Priority | Links to the entries |
| --- | --- |
| <a name="p1--common-standards-and-tools"></a>P1 · Common standards and tools | [AGENTS.md](#ref-agents-md) · [Agent Skills](#ref-agent-skills) · [JSON Schema](#ref-json-schema) · [MCP](#ref-mcp) · [OpenAI Plugins](#ref-plugin-catalogue) · [Plugin Eval](#ref-plugin-eval) |
| <a name="p1--3d-exchange-drawings-and-integrations"></a>P1 · 3D exchange, drawings and integrations | [glTF](#ref-gltf) · [OpenPBR](#ref-openpbr) · [SketchUp releases](#ref-sketchup-releases) · [LayOut dimensions](#ref-layout-dimensions) · [SketchUp GLB](#ref-sketchup-glb) · [Antigravity MCP](#ref-antigravity-mcp) · [Meshy API](#ref-meshy-api) |
| <a name="p1--human-modelling-computer-vision-and-biomechanics"></a>P1 · Human modelling, computer vision and biomechanics | [Humanoit](#ref-humanoit) · [MediaPipe](#ref-mediapipe) · [OpenCV](#ref-opencv) · [MuSkeMo](#ref-muskemo) · [Anny](#ref-anny) · [MPFB2](#ref-mpfb2) · [SMPL-X](#ref-smpl-x) · [MHR](#ref-mhr) |
| <a name="p2--specialist-references"></a>P2 · Specialist references | [Agents SDK](#ref-agents-sdk) · [SketchUp tags and scenes](#ref-sketchup) · [Blender](#ref-blender) · [Physical Engineering](#ref-physical-engineering) |

## Manual review

The [manual catalogue](manual-references.json) contains 36 sources outside the daily report. Each priority group links to the same entries shown by subject above.

| Priority | Links to the entries |
| --- | --- |
| <a name="priority-1--essential"></a>P1 · Essential | [Drive file identity](#ref-drive-file-identity) · [File listing](#ref-drive-files-list) · [Revisions](#ref-drive-revisions) · [Recovery](#ref-drive-trash-restore) · [Templates](#ref-layout-templates) · [Scrapbooks](#ref-layout-scrapbooks) · [Model references](#ref-layout-model-references) · [Wix page permissions](#ref-wix-page-permissions) · [Velo](#ref-wix-velo-authorization) · [OWASP](#ref-owasp-authorization) |
| <a name="priority-2--technical-and-operational"></a>P2 · Technical and operational | [Commit comments](#ref-github-commit-comments) · [GitHub Actions](#ref-github-actions-workflows) · [Swarm](#ref-antigravity-swarm) · [Blender files](#ref-blender-blend-compatibility) · [View scale](#ref-layout-perspective-scale) · [Scan-to-Design](#ref-sketchup-scan-to-design) · [CloudCompare](#ref-cloudcompare-align) · [QGIS](#ref-qgis-georeferencer) · [PostGIS](#ref-postgis-st-distance) · [Match Photo](#ref-sketchup-match-photo) · [LLM-Grow](#ref-llm-grow) · [QuBE](#ref-qube) · [LiGO](#ref-ligo) · [LlamaFactory](#ref-llamafactory) · [Optuna](#ref-optuna) · [LM Evaluation Harness](#ref-lm-evaluation-harness) |
| <a name="priority-3--professional-disciplines"></a>P3 · Professional disciplines | [Planning report](#ref-victoria-planning-report) · [Small second homes](#ref-victoria-small-second-homes) · [Land titles](#ref-victoria-land-titles) · [Registered premises](#ref-victoria-registered-premises) · [Blum](#ref-blum-cabinet-configurator) · [Parts list](#ref-opencutlist-parts) · [Estimate](#ref-opencutlist-estimate) · [Road geometry](#ref-austroads-road-geometry) · [Drainage](#ref-austroads-road-drainage) · [SAM 3D Body](#ref-meta-sam-3d-body) |

## Adding a reference

1. Search both catalogues for the publisher URL, method and ID. If the method is already covered, link to that entry.
2. Ask what the reader needs to check. Choose one existing section for that decision. For example, a drawing scale belongs in S06, a site distance in S05 and an assembly clearance in S09.
3. Put the record in one catalogue. Assign its ID once under the most specific topic in [sections.json](sections.json). Add a topic inside an existing section when needed. Keep S01–S09 fixed as products, disciplines and versions change.
4. Add one source row and link to it from the appropriate priority list. Update the totals. For a second use, link to `#ref-<id>` and keep the source and check in one place.

To build the full index, join each ID in `sections.json` to exactly one record in the two catalogues. The section describes the work. The record supplies the priority, and the file determines how it is reviewed. The manual file’s `group` describes its priority group. Changing a topic has no effect on monitoring.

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
