import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateMigrationWave {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMigrating: {
      displayName: 'IsMigrating';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    migrationStartedAt: {
      displayName: 'MigrationStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waveNumber: {
      displayName: 'WaveNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Starts the migration process for a deployment wave and records the start timestamp.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrating: ActionParam.PrimitiveType<'boolean'>;

    readonly migrationStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveNumber: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts the migration process for a deployment wave and records the start timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateMigrationWave.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateMigrationWave.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts the migration process for a deployment wave and records the start timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMigrating
 * @param {ActionParam.PrimitiveType<"timestamp">} [migrationStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} waveNumber
 */
export interface initiateMigrationWave extends ActionDefinition<initiateMigrationWave.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateMigrationWave';
    description: 'Starts the migration process for a deployment wave and records the start timestamp.';
    displayName: 'Initiate Migration Wave';
    modifiedEntities: {
      DeploymentWave: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateMigrationWave.ParamsDefinition;
    rid: 'ri.action.initiate-migration-wave';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-migration-wave';

    signatures: initiateMigrationWave.Signatures;
  };
  apiName: 'initiateMigrationWave';
  type: 'action';
  unsanitizedApiName: 'initiate-migration-wave';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateMigrationWave: initiateMigrationWave = {
  apiName: 'initiateMigrationWave',
  type: 'action',
  unsanitizedApiName: 'initiate-migration-wave',
  osdkMetadata: $osdkMetadata,
};
