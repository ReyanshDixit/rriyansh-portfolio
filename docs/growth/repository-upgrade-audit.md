# Repository upgrade audit: first batch

- Inventory: 27 non-archived repositories, including 4 private repositories and 10 forks. No upstream PRs or modifications to branch-protection settings.
- Security triage: 18,974 current tracked text files across all 23 public repos checked for selected credential formats and tracked environment files; 879 entries skipped (binary, oversized, or symlink). Pattern hits in three Coven forks were test fixtures or redaction rules. Private: 252 selected source/config/doc files plus tracked path checks for all four repos, with no confirmed live credentials. This is not an exhaustive secret audit: Git history, ignored files, runtime systems, all token formats, and package vulnerabilities are outside this baseline.
- Published product fixes and README updates on changed feature repos; this is not a claim of comprehensive source review or upgrades on every repo. Workflow status is a timestamped snapshot; where version bumps landed after sampling, follow current GitHub Actions rather than assuming inherited success.
- Portfolio case study evidence lives in the adjacent private draft. No service, work page, deployment, registry publication, or version tag was published.
- Next priorities: verify the new Mac launcher on hardware; validate reported model failures with budget-safe synthetic fixtures; review the four private apps' build and mobile workflows; then align READMEs, case evidence, and version numbers only where upgrades are actually shipped.

| Repository | Visibility | Lineage | Default branch | CI snapshot |
| --- | --- | --- | --- | --- |
| arrow | public | fork | `master` | No recent runs returned |
| coven | public | fork | `main` | No recent runs returned |
| coven-cave | public | fork | `main` | No recent runs returned |
| coven-code | public | fork | `main` | No recent runs returned |
| cremecake | public | source | `main` | npm_and_yarn in / for react, @types/react - Update #1785467856: success; Verify café website: success; CodeQL: success |
| dateutil | public | fork | `master` | No recent runs returned |
| dreamgirl-makeup-studio | private | source | `main` | CodeQL: skipped; Verify website: success; github_actions in /. - Update #1785342376: success |
| hatch | public | fork | `master` | No recent runs returned |
| hybrid-rag-with-reranking | public | source | `main` | [Verify Hybrid RAG: success](https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/49167413684); [CodeQL: success](https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/49167413637) |
| junit-triage | public | source | `main` | [CI: success](https://github.com/rriyansh/junit-triage/actions/runs/49167469168); [CodeQL: success](https://github.com/rriyansh/junit-triage/actions/runs/49167469198) |
| llm-cost-router | public | source | `main` | [CodeQL: in_progress](https://github.com/rriyansh/llm-cost-router/actions/runs/49167524474); [Verify LLM Cost Router: success](https://github.com/rriyansh/llm-cost-router/actions/runs/49167524499) |
| Local-Rag-Pipeline-Visualizer | public | source | `main` | [CodeQL: in_progress](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/actions/runs/49167538410); [Verify Local RAG: in_progress](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/actions/runs/49167538422) |
| loguru | public | fork | `master` | No recent runs returned |
| macagent | public | source | `main` | [Verify Mac Agent source: success](https://github.com/rriyansh/macagent/actions/runs/49166650849); [CodeQL: success](https://github.com/rriyansh/macagent/actions/runs/49166650836) |
| mcp-api-bridge | public | source | `main` | [CI: success](https://github.com/rriyansh/mcp-api-bridge/actions/runs/49167429031); [CodeQL: success](https://github.com/rriyansh/mcp-api-bridge/actions/runs/49167429110) |
| MOMOS | private | source | `main` | Verify Millet Tribe site: success; CodeQL: skipped; npm_and_yarn in /. - Update #1785306305: success |
| MotionWeb | public | source | `main` | [Verify MotionWeb: success](https://github.com/rriyansh/MotionWeb/actions/runs/49167382380); [CodeQL: success](https://github.com/rriyansh/MotionWeb/actions/runs/49167382280); [Verify MotionWeb render formats: success](https://github.com/rriyansh/MotionWeb/actions/runs/49167382302) |
| open-agent-skills | public | source | `main` | [CodeQL: success](https://github.com/rriyansh/open-agent-skills/actions/runs/49167271068); [Build and package smoke test: success](https://github.com/rriyansh/open-agent-skills/actions/runs/49167271124) |
| packgate | public | source | `main` | [CI: success](https://github.com/rriyansh/packgate/actions/runs/49167231249); [CodeQL: success](https://github.com/rriyansh/packgate/actions/runs/49167231228) |
| pycodestyle | public | fork | `main` | No recent runs returned |
| RAG-Assistant | public | source | `main` | [CodeQL: success](https://github.com/rriyansh/RAG-Assistant/actions/runs/49167178693); [CI: success](https://github.com/rriyansh/RAG-Assistant/actions/runs/49167178705) |
| ram-vastar-bhandar | public | fork | `main` | No recent runs returned |
| resoAGENT | private | source | `main` | github_actions in /. - Update #1785486634: success; Verify documentation site: success; CodeQL: skipped |
| rriyansh | public | source | `main` | Generate Snake Contribution Grid: success; Generate Snake Contribution Grid: success; Generate Snake Contribution Grid: success |
| rriyansh-portfolio | private | source | `main` | Portfolio production and dependency checks: success; CodeQL: skipped; Broken links: success |
| slm-invoice-json-extractor-lora | public | source | `main` | [Verify invoice OCR and extraction contract: success](https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49167429731); [CodeQL: success](https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49167429644) |
| typescript-eslint | public | fork | `main` | No recent runs returned |
