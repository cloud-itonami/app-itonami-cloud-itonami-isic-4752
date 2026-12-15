import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmSupplyReceipt {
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
    isReceived: {
      displayName: 'IsReceived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderAmount: {
      displayName: 'OrderAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    placedAt: {
      displayName: 'PlacedAt';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Confirm that goods from a vendor supply order have been received and logged.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReceived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderAmount: ActionParam.PrimitiveType<'double'>;

    readonly placedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that goods from a vendor supply order have been received and logged.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmSupplyReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmSupplyReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm that goods from a vendor supply order have been received and logged.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReceived]
 * @param {ActionParam.PrimitiveType<"double">} orderAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} placedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface confirmSupplyReceipt extends ActionDefinition<confirmSupplyReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmSupplyReceipt';
    description: 'Confirm that goods from a vendor supply order have been received and logged.';
    displayName: 'Confirm Supply Receipt';
    modifiedEntities: {
      VendorSupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmSupplyReceipt.ParamsDefinition;
    rid: 'ri.action.confirm-supply-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-supply-receipt';

    signatures: confirmSupplyReceipt.Signatures;
  };
  apiName: 'confirmSupplyReceipt';
  type: 'action';
  unsanitizedApiName: 'confirm-supply-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmSupplyReceipt: confirmSupplyReceipt = {
  apiName: 'confirmSupplyReceipt',
  type: 'action',
  unsanitizedApiName: 'confirm-supply-receipt',
  osdkMetadata: $osdkMetadata,
};
