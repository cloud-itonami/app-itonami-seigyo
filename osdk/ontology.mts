import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIoPointRegistry = defineObject({
  apiName: "IoPointRegistry",
  displayName: "I/O Point Registry",
  pluralDisplayName: "I/O Point Registrys",
  description: "Canonical registry of field-level I/O points across all manufacturing cells, binding physical sensors and actuators to control logic addresses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointAddress: str(),
    pointType: str(),
    engineeringUnit: str(),
    rangeLow: dbl(),
    rangeHigh: dbl(),
    calibrationDue: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlcProgramAttestation = defineObject({
  apiName: "PlcProgramAttestation",
  displayName: "PLC Program Attestation",
  pluralDisplayName: "PLC Program Attestations",
  description: "Signed attestation record binding a PLC logic program to its source repository, build digest, and safety classification under ADR-2606111000.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programDigest: str(),
    sourceCommit: str(),
    safetyClass: str(),
    attestedAt: ts(),
    attestationDigest: str(),
    runtimeTarget: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterlockVerificationRecord = defineObject({
  apiName: "InterlockVerificationRecord",
  displayName: "Interlock Verification Record",
  pluralDisplayName: "Interlock Verification Records",
  description: "Verification record confirming that safety interlock logic has been tested and passed under the ABSOLUTE safety invariant of ADR-2606111000 §3.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    interlockId: str(),
    verificationMethod: str(),
    result: str(),
    verifiedAt: ts(),
    responseTimeMs: int(),
    failSafeConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSetpointEnvelope = defineObject({
  apiName: "SetpointEnvelope",
  displayName: "Setpoint Envelope",
  pluralDisplayName: "Setpoint Envelopes",
  description: "Governed envelope carrying validated setpoint values from L3 recipe orchestration down to L1 PLC execution, with execution mode binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeDigest: str(),
    issuedAt: ts(),
    targetCell: str(),
    pidTuningSet: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryAggregateRecord = defineObject({
  apiName: "TelemetryAggregateRecord",
  displayName: "Telemetry Aggregate Record",
  pluralDisplayName: "Telemetry Aggregate Records",
  description: "Aggregated telemetry data window from field devices, used for process monitoring, anomaly detection, and control loop performance analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aggregateWindowStart: ts(),
    aggregateWindowEnd: ts(),
    sampleCount: int(),
    meanValue: dbl(),
    stdDeviation: dbl(),
    alarmEventCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSeigyoReview = defineObject({
  apiName: "SilenSeigyoReview",
  displayName: "SIL Seigyo Review",
  pluralDisplayName: "SIL Seigyo Reviews",
  description: "Safety Integrity Level review record for control layer artifacts, ensuring compliance with the seigyo safety charter and ADR governance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScope: str(),
    reviewerId: str(),
    reviewedAt: ts(),
    findingsCount: int(),
    criticalFindingsCount: int(),
    reviewOutcome: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIoPointAttestedBy = defineLink({
  apiName: "ioPointAttestedBy",
  one: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "attestedPoints",
      displayName: "attestedPoints",
      pluralDisplayName: "attestedPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlcProgramAttestation,
    metadata: {
      apiName: "attestingProgram",
      displayName: "attestingProgram",
      pluralDisplayName: "attestingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInterlockVerifiedBy = defineLink({
  apiName: "interlockVerifiedBy",
  one: {
    object: objPlcProgramAttestation,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterlockVerificationRecord,
    metadata: {
      apiName: "verifiedProgram",
      displayName: "verifiedProgram",
      pluralDisplayName: "verifiedProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSetpointIssuedTo = defineLink({
  apiName: "setpointIssuedTo",
  one: {
    object: objSetpointEnvelope,
    metadata: {
      apiName: "targetPoints",
      displayName: "targetPoints",
      pluralDisplayName: "targetPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "issuingEnvelope",
      displayName: "issuingEnvelope",
      pluralDisplayName: "issuingEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTelemetryFromPoint = defineLink({
  apiName: "telemetryFromPoint",
  one: {
    object: objTelemetryAggregateRecord,
    metadata: {
      apiName: "sourcePoints",
      displayName: "sourcePoints",
      pluralDisplayName: "sourcePoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "contributingAggregate",
      displayName: "contributingAggregate",
      pluralDisplayName: "contributingAggregate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversArtifact = defineLink({
  apiName: "reviewCoversArtifact",
  one: {
    object: objSilenSeigyoReview,
    metadata: {
      apiName: "reviewedArtifacts",
      displayName: "reviewedArtifacts",
      pluralDisplayName: "reviewedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlcProgramAttestation,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "seigyoIndustrialControlToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "seigyoIndustrialControlGovernedRecords",
      displayName: "seigyoIndustrialControlGovernedRecords",
      pluralDisplayName: "seigyoIndustrialControlGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "seigyoIndustrialControlToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "seigyoIndustrialControlDomainItems",
      displayName: "seigyoIndustrialControlDomainItems",
      pluralDisplayName: "seigyoIndustrialControlDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterIoPoint = defineCreateObjectAction({
  objectType: objIoPointRegistry,
  apiName: "register-io-point",
  displayName: "Register I/O Point",
  description: "Registers a new field-level I/O point into the control layer registry with calibration metadata and signal classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointAddress: reqStr(),
    pointType: reqStr(),
    engineeringUnit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestPlcProgram = defineCreateObjectAction({
  objectType: objPlcProgramAttestation,
  apiName: "attest-plc-program",
  displayName: "Attest PLC Program",
  description: "Issues a signed attestation for a compiled PLC program, binding source commit, safety class, and runtime target under ADR governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programDigest: reqStr(),
    sourceCommit: reqStr(),
    safetyClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyInterlock = defineCreateObjectAction({
  objectType: objInterlockVerificationRecord,
  apiName: "verify-interlock",
  displayName: "Verify Interlock",
  description: "Records the result of an interlock verification test including response time measurement and fail-safe confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    interlockId: reqStr(),
    verificationMethod: reqStr(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSetpointEnvelope = defineCreateObjectAction({
  objectType: objSetpointEnvelope,
  apiName: "issue-setpoint-envelope",
  displayName: "Issue Setpoint Envelope",
  description: "Issues a governed setpoint envelope from L3 recipe orchestration to the control layer with execution mode binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeDigest: reqStr(),
    issuedAt: reqTs(),
    targetCell: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectTelemetryAggregate = defineCreateObjectAction({
  objectType: objTelemetryAggregateRecord,
  apiName: "collect-telemetry-aggregate",
  displayName: "Collect Telemetry Aggregate",
  description: "Aggregates telemetry samples from registered I/O points into a time-windowed record for monitoring and analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aggregateWindowStart: reqTs(),
    aggregateWindowEnd: reqTs(),
    sampleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenSeigyoReview,
  apiName: "conduct-silen-review",
  displayName: "Conduct SIL Review",
  description: "Initiates and records a Safety Integrity Level review of control layer artifacts against the seigyo safety charter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScope: reqStr(),
    reviewerId: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
