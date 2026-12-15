export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4752" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-475-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hardwarepaintglassretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4752" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hardware Paint Glass Retail Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4752 specialty retail operations covering sales, inventory, tinting orders, vendor supply coordination, floor-staff scheduling, and hazmat safety flagging." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hardware-paint-glass-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "InventoryItem": "entityId",
  "TintingOrder": "entityId",
  "VendorSupplyOrder": "entityId",
  "FloorStaffSchedule": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "update-inventory-level": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  },
  "complete-tinting-order": {
    "objectType": "TintingOrder",
    "primaryKey": "entityId"
  },
  "confirm-supply-receipt": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "entityId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
