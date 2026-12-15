import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMaintenanceEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    eventDescription: {
      displayName: 'EventDescription';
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
    isPreventive: {
      displayName: 'IsPreventive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Logs a completed maintenance event against plant equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPreventive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly performedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed maintenance event against plant equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMaintenanceEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMaintenanceEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed maintenance event against plant equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPreventive]
 * @param {ActionParam.PrimitiveType<"timestamp">} performedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMaintenanceEvent extends ActionDefinition<recordMaintenanceEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMaintenanceEvent';
    description: 'Logs a completed maintenance event against plant equipment.';
    displayName: 'Record Maintenance Event';
    modifiedEntities: {
      MaintenanceEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMaintenanceEvent.ParamsDefinition;
    rid: 'ri.action.record-maintenance-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-maintenance-event';

    signatures: recordMaintenanceEvent.Signatures;
  };
  apiName: 'recordMaintenanceEvent';
  type: 'action';
  unsanitizedApiName: 'record-maintenance-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMaintenanceEvent: recordMaintenanceEvent = {
  apiName: 'recordMaintenanceEvent',
  type: 'action',
  unsanitizedApiName: 'record-maintenance-event',
  osdkMetadata: $osdkMetadata,
};
