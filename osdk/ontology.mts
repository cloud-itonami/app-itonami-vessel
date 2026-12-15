import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vessel under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVesselRegistryEntry = defineObject({
  apiName: "VesselRegistryEntry",
  displayName: "Vessel Registry Entry",
  pluralDisplayName: "Vessel Registry Entrys",
  description: "A registered vessel artifact tracked in the Itonami registry with versioning and lifecycle metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    registryVersion: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba S-Form Artifact",
  pluralDisplayName: "Kotoba S-Form Artifacts",
  description: "A Kotoba S-form specification file used to define vessel state, UI, or desktop behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    kotobaDialect: str(),
    compileStatus: str(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentWave = defineObject({
  apiName: "DeploymentWave",
  displayName: "Deployment Wave",
  pluralDisplayName: "Deployment Waves",
  description: "A deployment wave grouping vessel artifacts for coordinated release and migration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    category: str(),
    isMigrating: bool(),
    migrationStartedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "An operator interaction session with the vessel registry system for diagnostics and management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    sessionDurationSeconds: int(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking the migration state of vessel artifacts between registry versions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceVersion: str(),
    targetVersion: str(),
    completionRatio: dbl(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselHasKotobaArtifact = defineLink({
  apiName: "vesselHasKotobaArtifact",
  one: {
    object: objVesselRegistryEntry,
    metadata: {
      apiName: "kotobaArtifacts",
      displayName: "kotobaArtifacts",
      pluralDisplayName: "kotobaArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "vesselRegistryEntry",
      displayName: "vesselRegistryEntry",
      pluralDisplayName: "vesselRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentWaveContainsVessel = defineLink({
  apiName: "deploymentWaveContainsVessel",
  one: {
    object: objDeploymentWave,
    metadata: {
      apiName: "vesselEntries",
      displayName: "vesselEntries",
      pluralDisplayName: "vesselEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRegistryEntry,
    metadata: {
      apiName: "deploymentWave",
      displayName: "deploymentWave",
      pluralDisplayName: "deploymentWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSessionActedOnVessel = defineLink({
  apiName: "operatorSessionActedOnVessel",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "actedOnVessels",
      displayName: "actedOnVessels",
      pluralDisplayName: "actedOnVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRegistryEntry,
    metadata: {
      apiName: "operatorSession",
      displayName: "operatorSession",
      pluralDisplayName: "operatorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordCoversWave = defineLink({
  apiName: "migrationRecordCoversWave",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "coveredWaves",
      displayName: "coveredWaves",
      pluralDisplayName: "coveredWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentWave,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaArtifactBelongsToWave = defineLink({
  apiName: "kotobaArtifactBelongsToWave",
  one: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "belongingWaves",
      displayName: "belongingWaves",
      pluralDisplayName: "belongingWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentWave,
    metadata: {
      apiName: "kotobaArtifact",
      displayName: "kotobaArtifact",
      pluralDisplayName: "kotobaArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVesselEntry = defineCreateObjectAction({
  objectType: objVesselRegistryEntry,
  apiName: "register-vessel-entry",
  displayName: "Register Vessel Entry",
  description: "Creates a new vessel registry entry with initial version and activation state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselName: reqStr(),
    registryVersion: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileKotobaArtifact = defineCreateObjectAction({
  objectType: objKotobaArtifact,
  apiName: "compile-kotoba-artifact",
  displayName: "Compile Kotoba Artifact",
  description: "Triggers compilation of a Kotoba S-form artifact and updates its compile status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    kotobaDialect: reqStr(),
    compileStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMigrationWave = defineCreateObjectAction({
  objectType: objDeploymentWave,
  apiName: "initiate-migration-wave",
  displayName: "Initiate Migration Wave",
  description: "Starts the migration process for a deployment wave and records the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    category: reqStr(),
    isMigrating: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateVesselEntry = defineCreateObjectAction({
  objectType: objVesselRegistryEntry,
  apiName: "deactivate-vessel-entry",
  displayName: "Deactivate Vessel Entry",
  description: "Marks a vessel registry entry as inactive, removing it from active deployment pipelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselName: reqStr(),
    registryVersion: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationRecord = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "complete-migration-record",
  displayName: "Complete Migration Record",
  description: "Marks a migration record as fully completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceVersion: reqStr(),
    targetVersion: reqStr(),
    completionRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
