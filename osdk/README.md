<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vessel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vessel-v1`
- **Display Name**: Vessel Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `vesselRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `vesselRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `VesselRegistryEntry` (PK: `entityId`) — A registered vessel artifact tracked in the Itonami vessel registry with lifecycle state and validation posture.
- `DeploymentWave` (PK: `entityId`) — A coordinated deployment wave that groups vessel entries for synchronized promotion or rollback.
- `KotobaArtifact` (PK: `entityId`) — A compiled Kotoba S-form artifact used in the vessel build pipeline, including WASM modules and state definitions.
- `MigrationRecord` (PK: `entityId`) — A record tracking a single migration step within a deployment wave, including completion status and validation results.
- `OperatorSession` (PK: `entityId`) — An authenticated operator session that authorizes actions against the vessel registry ontology.
