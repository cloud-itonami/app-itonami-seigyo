export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seigyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seigyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seigyoindustrialcontrol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeigyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seigyo Control Layer Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISA-95 L0–L2 industrial control ontology governing PLC program attestation, interlock verification, I/O point registry, setpoint envelopes, telemetry aggregation, and SIL-level control reviews for the" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "seigyoIndustrialControlToRepositoryAnchor",
    "fromObject": "IoPointRegistry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "seigyoIndustrialControlToCanonicalParent",
    "fromObject": "IoPointRegistry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/seigyo-industrial-control-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IoPointRegistry": "entityId",
  "PlcProgramAttestation": "entityId",
  "InterlockVerificationRecord": "entityId",
  "SetpointEnvelope": "entityId",
  "TelemetryAggregateRecord": "entityId",
  "SilenSeigyoReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-io-point": {
    "objectType": "IoPointRegistry",
    "primaryKey": "entityId"
  },
  "attest-plc-program": {
    "objectType": "PlcProgramAttestation",
    "primaryKey": "entityId"
  },
  "verify-interlock": {
    "objectType": "InterlockVerificationRecord",
    "primaryKey": "entityId"
  },
  "issue-setpoint-envelope": {
    "objectType": "SetpointEnvelope",
    "primaryKey": "entityId"
  },
  "collect-telemetry-aggregate": {
    "objectType": "TelemetryAggregateRecord",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenSeigyoReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
