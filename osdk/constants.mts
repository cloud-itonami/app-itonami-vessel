export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vessel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vessel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivesselregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVessel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Vessel Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing vessel registry entries, deployment states, and Kotoba S-form artifacts within the Itonami cloud platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vessel-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VesselRegistryEntry": "entityId",
  "KotobaArtifact": "entityId",
  "DeploymentWave": "entityId",
  "OperatorSession": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vessel-entry": {
    "objectType": "VesselRegistryEntry",
    "primaryKey": "entityId"
  },
  "compile-kotoba-artifact": {
    "objectType": "KotobaArtifact",
    "primaryKey": "entityId"
  },
  "initiate-migration-wave": {
    "objectType": "DeploymentWave",
    "primaryKey": "entityId"
  },
  "deactivate-vessel-entry": {
    "objectType": "VesselRegistryEntry",
    "primaryKey": "entityId"
  },
  "complete-migration-record": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
