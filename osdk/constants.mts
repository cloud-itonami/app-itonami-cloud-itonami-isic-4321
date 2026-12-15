export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityelectricalinstallation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Electrical Installation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for licensed electrical trade work coordination, robotics-assisted installation, permit tracking, and inspection governance under ISIC Rev.5 4321." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-electrical-installation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationProject": "entityId",
  "LicensedElectrician": "entityId",
  "PermitRecord": "entityId",
  "InspectionRecord": "entityId",
  "RoboticsTask": "entityId",
  "LegalBasisEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-robotics-task": {
    "objectType": "RoboticsTask",
    "primaryKey": "entityId"
  },
  "gate-task-by-governor": {
    "objectType": "RoboticsTask",
    "primaryKey": "entityId"
  },
  "record-inspection-result": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "verify-electrician-license": {
    "objectType": "LicensedElectrician",
    "primaryKey": "entityId"
  },
  "energize-installation": {
    "objectType": "InstallationProject",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
