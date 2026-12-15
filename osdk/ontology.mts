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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4752 under ADR-2608130100 and ADR-0093.",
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

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A logged sales or return transaction at a hardware/paint/glass specialty store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionType: str(),
    totalAmount: dbl(),
    occurredAt: ts(),
    isHazmatInvolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A merchandise SKU tracked in the store's stock ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    category: str(),
    quantityOnHand: int(),
    unitPrice: dbl(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTintingOrder = defineObject({
  apiName: "TintingOrder",
  displayName: "Tinting Order",
  pluralDisplayName: "Tinting Orders",
  description: "A custom paint tinting or glass cutting order placed by a customer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    colorFormula: str(),
    glassDimensions: str(),
    estimatedCompletion: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered vendor for merchandise replenishment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    orderAmount: dbl(),
    placedAt: ts(),
    isReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffSchedule = defineObject({
  apiName: "FloorStaffSchedule",
  displayName: "Floor Staff Schedule",
  pluralDisplayName: "Floor Staff Schedules",
  description: "A shift assignment record for store floor personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isCertifiedForHazmat: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged hazmat-handling or consumer-safety concern requiring follow-up.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionContainsItem = defineLink({
  apiName: "transactionContainsItem",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "itemsInTransaction",
      displayName: "itemsInTransaction",
      pluralDisplayName: "itemsInTransaction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "transactionsContainingItem",
      displayName: "transactionsContainingItem",
      pluralDisplayName: "transactionsContainingItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTintingOrderReferencesItem = defineLink({
  apiName: "tintingOrderReferencesItem",
  one: {
    object: objTintingOrder,
    metadata: {
      apiName: "referencedItems",
      displayName: "referencedItems",
      pluralDisplayName: "referencedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "tintingOrdersReferencingItem",
      displayName: "tintingOrdersReferencingItem",
      pluralDisplayName: "tintingOrdersReferencingItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderReplenishesItem = defineLink({
  apiName: "supplyOrderReplenishesItem",
  one: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "replenishedItems",
      displayName: "replenishedItems",
      pluralDisplayName: "replenishedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "supplyOrdersReplenishingItem",
      displayName: "supplyOrdersReplenishingItem",
      pluralDisplayName: "supplyOrdersReplenishingItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleAssignedToTransaction = defineLink({
  apiName: "scheduleAssignedToTransaction",
  one: {
    object: objFloorStaffSchedule,
    metadata: {
      apiName: "coveredTransactions",
      displayName: "coveredTransactions",
      pluralDisplayName: "coveredTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "scheduleCoveringTransaction",
      displayName: "scheduleCoveringTransaction",
      pluralDisplayName: "scheduleCoveringTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernFlagRaisedOnTransaction = defineLink({
  apiName: "concernFlagRaisedOnTransaction",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "flaggedTransactions",
      displayName: "flaggedTransactions",
      pluralDisplayName: "flaggedTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "concernFlagsOnTransaction",
      displayName: "concernFlagsOnTransaction",
      pluralDisplayName: "concernFlagsOnTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRetailTransaction = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-transaction",
  displayName: "Log Retail Transaction",
  description: "Record a new sales or return transaction with amount, type, and hazmat indicator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionType: reqStr(),
    totalAmount: reqDbl(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInventoryLevel = defineCreateObjectAction({
  objectType: objInventoryItem,
  apiName: "update-inventory-level",
  displayName: "Update Inventory Level",
  description: "Adjust the quantity on hand for a merchandise item after sale, return, or restock.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    category: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTintingOrder = defineCreateObjectAction({
  objectType: objTintingOrder,
  apiName: "complete-tinting-order",
  displayName: "Complete Tinting Order",
  description: "Mark a custom tinting or glass cutting order as fulfilled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    colorFormula: reqStr(),
    glassDimensions: reqStr(),
    estimatedCompletion: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSupplyReceipt = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "confirm-supply-receipt",
  displayName: "Confirm Supply Receipt",
  description: "Confirm that goods from a vendor supply order have been received and logged.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    orderAmount: reqDbl(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Flag a hazmat-handling or consumer-safety concern for follow-up investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a previously raised safety concern as resolved after corrective action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
