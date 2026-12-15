export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seigyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seigyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seigyoindustrialcontrol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeigyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seigyo Industrial Control Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISA-95 L0–L2 industrial control layer ontology covering PLC programs, SCADA projects, interlock verification, telemetry, and safety attestation for the seigyo substrate actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seigyo-industrial-control-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlcProgramAttestation": "attestationId",
  "IoPointRegistry": "pointId",
  "InterlockVerificationRecord": "verificationId",
  "TelemetryAggregateRecord": "aggregateId",
  "SetpointEnvelope": "envelopeId",
  "SilenSeigyoReview": "reviewId"
} as const;
export const ACTION_BINDINGS = {
  "attest-plc-program": {
    "objectType": "PlcProgramAttestation",
    "primaryKey": "attestationId"
  },
  "register-io-point": {
    "objectType": "IoPointRegistry",
    "primaryKey": "pointId"
  },
  "verify-interlock": {
    "objectType": "InterlockVerificationRecord",
    "primaryKey": "verificationId"
  },
  "collect-telemetry-aggregate": {
    "objectType": "TelemetryAggregateRecord",
    "primaryKey": "aggregateId"
  },
  "issue-setpoint-envelope": {
    "objectType": "SetpointEnvelope",
    "primaryKey": "envelopeId"
  },
  "conduct-silen-review": {
    "objectType": "SilenSeigyoReview",
    "primaryKey": "reviewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
