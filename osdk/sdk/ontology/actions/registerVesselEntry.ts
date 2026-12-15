import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVesselEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryVersion: {
      displayName: 'RegistryVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new vessel registry entry with initial version and activation state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new vessel registry entry with initial version and activation state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVesselEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVesselEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new vessel registry entry with initial version and activation state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} registryVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface registerVesselEntry extends ActionDefinition<registerVesselEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVesselEntry';
    description: 'Creates a new vessel registry entry with initial version and activation state.';
    displayName: 'Register Vessel Entry';
    modifiedEntities: {
      VesselRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVesselEntry.ParamsDefinition;
    rid: 'ri.action.register-vessel-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vessel-entry';

    signatures: registerVesselEntry.Signatures;
  };
  apiName: 'registerVesselEntry';
  type: 'action';
  unsanitizedApiName: 'register-vessel-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVesselEntry: registerVesselEntry = {
  apiName: 'registerVesselEntry',
  type: 'action',
  unsanitizedApiName: 'register-vessel-entry',
  osdkMetadata: $osdkMetadata,
};
