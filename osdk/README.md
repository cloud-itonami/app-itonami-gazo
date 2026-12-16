<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gazo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gazo-v1`
- **Display Name**: Gazo Diffusion Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gazoDiffusionPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gazoDiffusionPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `GazoArtifact` (PK: `entityId`) — A versioned artifact representing a diffusion model or application bundle managed in the Gazo registry.
- `DiffusionModel` (PK: `entityId`) — A registered diffusion model with associated weights, architecture metadata, and inference configuration.
- `GenerationSession` (PK: `entityId`) — An active or completed image generation session using a diffusion model.
- `WorkerPipeline` (PK: `entityId`) — A deployment pipeline for distributing diffusion workers across compute nodes.
- `AppViewRelease` (PK: `entityId`) — A published release of the Svelte-based app view containing compiled assets and model bundles.
