import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchOpenedAt: {
      displayName: 'BatchOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectRate: {
      displayName: 'DefectRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isQualityApproved: {
      displayName: 'IsQualityApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadTestResult: {
      displayName: 'LoadTestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Opens a new production batch for a specified product type and quantity.
   */
  export interface Params {
    readonly batchOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadTestResult: ActionParam.PrimitiveType<'string'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new production batch for a specified product type and quantity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new production batch for a specified product type and quantity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchOpenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [defectRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityApproved]
 * @param {ActionParam.PrimitiveType<"string">} loadTestResult
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openProductionBatch extends ActionDefinition<openProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openProductionBatch';
    description: 'Opens a new production batch for a specified product type and quantity.';
    displayName: 'Open Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: openProductionBatch.ParamsDefinition;
    rid: 'ri.action.open-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-production-batch';

    signatures: openProductionBatch.Signatures;
  };
  apiName: 'openProductionBatch';
  type: 'action';
  unsanitizedApiName: 'open-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const openProductionBatch: openProductionBatch = {
  apiName: 'openProductionBatch',
  type: 'action',
  unsanitizedApiName: 'open-production-batch',
  osdkMetadata: $osdkMetadata,
};
