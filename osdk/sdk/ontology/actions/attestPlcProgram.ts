import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestPlcProgram {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    programName: {
      displayName: 'ProgramName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runtimeVersion: {
      displayName: 'RuntimeVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuredTextSource: {
      displayName: 'StructuredTextSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Create or update a PLC program attestation record, verifying OpenPLC runtime compatibility and structured text source integrity.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programName: ActionParam.PrimitiveType<'string'>;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtimeVersion: ActionParam.PrimitiveType<'string'>;

    readonly structuredTextSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a PLC program attestation record, verifying OpenPLC runtime compatibility and structured text source integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestPlcProgram.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestPlcProgram.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a PLC program attestation record, verifying OpenPLC runtime compatibility and structured text source integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} programName
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"string">} runtimeVersion
 * @param {ActionParam.PrimitiveType<"string">} structuredTextSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestPlcProgram extends ActionDefinition<attestPlcProgram.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestPlcProgram';
    description: 'Create or update a PLC program attestation record, verifying OpenPLC runtime compatibility and structured text source integrity.';
    displayName: 'Attest PLC Program';
    modifiedEntities: {
      PlcProgramAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestPlcProgram.ParamsDefinition;
    rid: 'ri.action.attest-plc-program';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-plc-program';

    signatures: attestPlcProgram.Signatures;
  };
  apiName: 'attestPlcProgram';
  type: 'action';
  unsanitizedApiName: 'attest-plc-program';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestPlcProgram: attestPlcProgram = {
  apiName: 'attestPlcProgram',
  type: 'action',
  unsanitizedApiName: 'attest-plc-program',
  osdkMetadata: $osdkMetadata,
};
