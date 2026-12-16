<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-seigyo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-seigyo-v1`
- **Display Name**: Seigyo Control Layer Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `seigyoIndustrialControlToRepositoryAnchor` -> `gov.RepositoryAnchor`, `seigyoIndustrialControlToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IoPointRegistry` (PK: `entityId`) — Canonical registry of field-level I/O points across all manufacturing cells, binding physical sensors and actuators to control logic addresses.
- `PlcProgramAttestation` (PK: `entityId`) — Signed attestation record binding a PLC logic program to its source repository, build digest, and safety classification under ADR-2606111000.
- `InterlockVerificationRecord` (PK: `entityId`) — Verification record confirming that safety interlock logic has been tested and passed under the ABSOLUTE safety invariant of ADR-2606111000 §3.
- `SetpointEnvelope` (PK: `entityId`) — Governed envelope carrying validated setpoint values from L3 recipe orchestration down to L1 PLC execution, with execution mode binding.
- `TelemetryAggregateRecord` (PK: `entityId`) — Aggregated telemetry data window from field devices, used for process monitoring, anomaly detection, and control loop performance analysis.
- `SilenSeigyoReview` (PK: `entityId`) — Safety Integrity Level review record for control layer artifacts, ensuring compliance with the seigyo safety charter and ADR governance gates.
