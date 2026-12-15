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
  description: "Common governed interface for cloud-itonami/app-itonami-seigyo under ADR-2608130100 and ADR-0093.",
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

export const objPlcProgramAttestation = defineObject({
  apiName: "PlcProgramAttestation",
  displayName: "PLC Program Attestation",
  pluralDisplayName: "PLC Program Attestations",
  description: "Attestation record for a PLC logic program verified under the seigyo charter, covering OpenPLC L1 runtime and structured text source provenance.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    programName: str(),
    runtimeVersion: str(),
    structuredTextSource: str(),
    attestedAt: ts(),
    isVerified: bool(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIoPointRegistry = defineObject({
  apiName: "IoPointRegistry",
  displayName: "I/O Point Registry",
  pluralDisplayName: "I/O Point Registrys",
  description: "Registry of field-level I/O points across the control layer, mapping physical sensors and actuators to logical addresses.",
  primaryKeyPropertyApiName: "pointId",
  titlePropertyApiName: "pointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pointId: str(),
    pointName: str(),
    pointType: str(),
    address: str(),
    isHardwired: bool(),
    registeredAt: ts(),
    attestationId: str(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterlockVerificationRecord = defineObject({
  apiName: "InterlockVerificationRecord",
  displayName: "Interlock Verification Record",
  pluralDisplayName: "Interlock Verification Records",
  description: "Record of safety interlock verification covering E-stop, over-pressure, over-temperature, gas detection, light curtain, and LOTO checks.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    interlockType: str(),
    relayLevel: str(),
    passCount: int(),
    failCount: int(),
    verifiedAt: ts(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryAggregateRecord = defineObject({
  apiName: "TelemetryAggregateRecord",
  displayName: "Telemetry Aggregate Record",
  pluralDisplayName: "Telemetry Aggregate Records",
  description: "Aggregated telemetry data from field devices and SCADA systems, used for process monitoring and PID loop tuning.",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "aggregateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aggregateId: str(),
    sourceSystem: str(),
    sampleCount: int(),
    meanValue: dbl(),
    stdDeviation: dbl(),
    collectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSetpointEnvelope = defineObject({
  apiName: "SetpointEnvelope",
  displayName: "Setpoint Envelope",
  pluralDisplayName: "Setpoint Envelopes",
  description: "Envelope defining acceptable setpoint ranges for a controlled process variable, bounded by safety limits.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    processVariable: str(),
    minSetpoint: dbl(),
    maxSetpoint: dbl(),
    isSafetyBounded: bool(),
    issuedAt: ts(),
    aggregateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSeigyoReview = defineObject({
  apiName: "SilenSeigyoReview",
  displayName: "Silent Seigyo Review",
  pluralDisplayName: "Silent Seigyo Reviews",
  description: "Review record for silent control-layer changes, ensuring no LLM or Murakumo inference touches safety-critical interlock logic.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewerName: str(),
    scope: str(),
    findingsCount: int(),
    isApproved: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlcProgramHasIoPoints = defineLink({
  apiName: "plcProgramHasIoPoints",
  one: {
    object: objPlcProgramAttestation,
    metadata: {
      apiName: "ioPoints",
      displayName: "ioPoints",
      pluralDisplayName: "ioPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "attestingProgram",
      displayName: "attestingProgram",
      pluralDisplayName: "attestingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkInterlockVerifiesIoPoint = defineLink({
  apiName: "interlockVerifiesIoPoint",
  one: {
    object: objInterlockVerificationRecord,
    metadata: {
      apiName: "verifiedPoints",
      displayName: "verifiedPoints",
      pluralDisplayName: "verifiedPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoPointRegistry,
    metadata: {
      apiName: "verifyingRecord",
      displayName: "verifyingRecord",
      pluralDisplayName: "verifyingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkTelemetryFeedsSetpoint = defineLink({
  apiName: "telemetryFeedsSetpoint",
  one: {
    object: objTelemetryAggregateRecord,
    metadata: {
      apiName: "setpointEnvelopes",
      displayName: "setpointEnvelopes",
      pluralDisplayName: "setpointEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSetpointEnvelope,
    metadata: {
      apiName: "telemetrySource",
      displayName: "telemetrySource",
      pluralDisplayName: "telemetrySource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "aggregateId",
});

export const linkReviewCoversPlcProgram = defineLink({
  apiName: "reviewCoversPlcProgram",
  one: {
    object: objSilenSeigyoReview,
    metadata: {
      apiName: "reviewedPrograms",
      displayName: "reviewedPrograms",
      pluralDisplayName: "reviewedPrograms",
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
  manyForeignKeyProperty: "reviewId",
});

export const linkSetpointConstrainsInterlock = defineLink({
  apiName: "setpointConstrainsInterlock",
  one: {
    object: objSetpointEnvelope,
    metadata: {
      apiName: "constrainedVerifications",
      displayName: "constrainedVerifications",
      pluralDisplayName: "constrainedVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterlockVerificationRecord,
    metadata: {
      apiName: "constrainingEnvelope",
      displayName: "constrainingEnvelope",
      pluralDisplayName: "constrainingEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const actionAttestPlcProgram = defineCreateObjectAction({
  objectType: objPlcProgramAttestation,
  apiName: "attest-plc-program",
  displayName: "Attest PLC Program",
  description: "Create or update a PLC program attestation record, verifying OpenPLC runtime compatibility and structured text source integrity.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    programName: reqStr(),
    runtimeVersion: reqStr(),
    structuredTextSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIoPoint = defineCreateObjectAction({
  objectType: objIoPointRegistry,
  apiName: "register-io-point",
  displayName: "Register I/O Point",
  description: "Register a new field-level I/O point with its logical address, type classification, and hardwired safety relay status.",
  status: "active",
  parameterConfiguration: {
    pointId: reqStr(),
    pointName: reqStr(),
    pointType: reqStr(),
    address: reqStr(),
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
  displayName: "Verify Safety Interlock",
  description: "Record a safety interlock verification pass or failure for E-stop, over-pressure, over-temperature, gas detection, light curtain, or LOTO checks.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    interlockType: reqStr(),
    relayLevel: reqStr(),
    passCount: reqInt(),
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
  description: "Aggregate telemetry samples from OpenPLC, FUXA, RapidSCADA, or OPC-UA sources into a single monitoring record.",
  status: "active",
  parameterConfiguration: {
    aggregateId: reqStr(),
    sourceSystem: reqStr(),
    sampleCount: reqInt(),
    meanValue: reqDbl(),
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
  description: "Issue a new setpoint envelope defining acceptable process variable ranges bounded by hardwired safety limits.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    processVariable: reqStr(),
    minSetpoint: reqDbl(),
    maxSetpoint: reqDbl(),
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
  displayName: "Conduct Silent Seigyo Review",
  description: "Initiate or complete a silent control-layer review ensuring no LLM or Murakumo inference touches safety-critical logic.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewerName: reqStr(),
    scope: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
