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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4321 under ADR-2608130100 and ADR-0093.",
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

export const objInstallationProject = defineObject({
  apiName: "InstallationProject",
  displayName: "Installation Project",
  pluralDisplayName: "Installation Projects",
  description: "A scoped electrical installation project covering conduit, cable, panel, or system work in a building or structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    siteAddress: str(),
    isicCode: str(),
    jurisdiction: str(),
    status: str(),
    budgetEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicensedElectrician = defineObject({
  apiName: "LicensedElectrician",
  displayName: "Licensed Electrician",
  pluralDisplayName: "Licensed Electricians",
  description: "A qualified electrician holding a valid license to perform electrical installation work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullName: str(),
    licenseNumber: str(),
    licenseExpiry: ts(),
    verifiedScope: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermitRecord = defineObject({
  apiName: "PermitRecord",
  displayName: "Permit Record",
  pluralDisplayName: "Permit Records",
  description: "An electrical permit issued by the jurisdictional authority for a specific installation project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    issuingAuthority: str(),
    isRevoked: bool(),
    legalBasisCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "An electrical inspection record documenting compliance verification of installed work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectorId: str(),
    inspectionDate: ts(),
    result: str(),
    findings: str(),
    severity: str(),
    nextInspectionDue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsTask = defineObject({
  apiName: "RoboticsTask",
  displayName: "Robotics Task",
  pluralDisplayName: "Robotics Tasks",
  description: "A proposed or executed robotic task for conduit/cable installation, panel assembly, or inspection assistance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    proposedBy: str(),
    governorDecision: str(),
    hazardLevel: str(),
    executionStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalBasisEntry = defineObject({
  apiName: "LegalBasisEntry",
  displayName: "Legal Basis Entry",
  pluralDisplayName: "Legal Basis Entrys",
  description: "A catalog entry from the per-jurisdiction legal basis catalog governing electrical trade operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    basisCode: str(),
    title: str(),
    officialSourceUrl: str(),
    isSafetyCritical: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectPermits = defineLink({
  apiName: "projectPermits",
  one: {
    object: objInstallationProject,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitRecord,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectInspections = defineLink({
  apiName: "projectInspections",
  one: {
    object: objInstallationProject,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkElectricianExecutesTask = defineLink({
  apiName: "electricianExecutesTask",
  one: {
    object: objLicensedElectrician,
    metadata: {
      apiName: "executedTasks",
      displayName: "executedTasks",
      pluralDisplayName: "executedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsTask,
    metadata: {
      apiName: "executingElectrician",
      displayName: "executingElectrician",
      pluralDisplayName: "executingElectrician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresLegalBasis = defineLink({
  apiName: "taskRequiresLegalBasis",
  one: {
    object: objRoboticsTask,
    metadata: {
      apiName: "requiredBases",
      displayName: "requiredBases",
      pluralDisplayName: "requiredBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalBasisEntry,
    metadata: {
      apiName: "governingTask",
      displayName: "governingTask",
      pluralDisplayName: "governingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitCoversProject = defineLink({
  apiName: "permitCoversProject",
  one: {
    object: objPermitRecord,
    metadata: {
      apiName: "coveredProjects",
      displayName: "coveredProjects",
      pluralDisplayName: "coveredProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationProject,
    metadata: {
      apiName: "permit",
      displayName: "permit",
      pluralDisplayName: "permit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeRoboticsTask = defineCreateObjectAction({
  objectType: objRoboticsTask,
  apiName: "propose-robotics-task",
  displayName: "Propose Robotics Task",
  description: "The Electrical Trade Advisor proposes a new robotics task for installation or inspection work, routed through the governor for gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    proposedBy: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateTaskByGovernor = defineCreateObjectAction({
  objectType: objRoboticsTask,
  apiName: "gate-task-by-governor",
  displayName: "Governor Gate Decision",
  description: "The Electrical Trade Governor evaluates a proposed task against legal basis, scope, hazard, and inspection gates, returning approved/rejected/requires-human-signoff.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    proposedBy: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspectionResult = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-inspection-result",
  displayName: "Record Inspection Result",
  description: "A licensed inspector records the outcome of an electrical inspection including findings, severity, and next inspection date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectorId: reqStr(),
    inspectionDate: reqTs(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyElectricianLicense = defineCreateObjectAction({
  objectType: objLicensedElectrician,
  apiName: "verify-electrician-license",
  displayName: "Verify Electrician License",
  description: "Validates that an electrician's license is current, active, and covers the required scope of work before authorizing task execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fullName: reqStr(),
    licenseNumber: reqStr(),
    licenseExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnergizeInstallation = defineCreateObjectAction({
  objectType: objInstallationProject,
  apiName: "energize-installation",
  displayName: "Energize Installation",
  description: "Initiates energization of a completed installation project; requires passed inspection and human sign-off for safety-critical operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    siteAddress: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
