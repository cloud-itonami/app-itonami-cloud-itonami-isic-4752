import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateInventoryLevel {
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
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Adjust the quantity on hand for a merchandise item after sale, return, or restock.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly unitPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjust the quantity on hand for a merchandise item after sale, return, or restock.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateInventoryLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateInventoryLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjust the quantity on hand for a merchandise item after sale, return, or restock.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"double">} [unitPrice]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateInventoryLevel extends ActionDefinition<updateInventoryLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateInventoryLevel';
    description: 'Adjust the quantity on hand for a merchandise item after sale, return, or restock.';
    displayName: 'Update Inventory Level';
    modifiedEntities: {
      InventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: updateInventoryLevel.ParamsDefinition;
    rid: 'ri.action.update-inventory-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-inventory-level';

    signatures: updateInventoryLevel.Signatures;
  };
  apiName: 'updateInventoryLevel';
  type: 'action';
  unsanitizedApiName: 'update-inventory-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateInventoryLevel: updateInventoryLevel = {
  apiName: 'updateInventoryLevel',
  type: 'action',
  unsanitizedApiName: 'update-inventory-level',
  osdkMetadata: $osdkMetadata,
};
