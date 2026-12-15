import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyInterlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    failCount: {
      displayName: 'FailCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interlockType: {
      displayName: 'InterlockType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passCount: {
      displayName: 'PassCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    relayLevel: {
      displayName: 'RelayLevel';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Record a safety interlock verification pass or failure for E-stop, over-pressure, over-temperature, gas detection, light curtain, or LOTO checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interlockType: ActionParam.PrimitiveType<'string'>;

    readonly passCount: ActionParam.PrimitiveType<'integer'>;

    readonly relayLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a safety interlock verification pass or failure for E-stop, over-pressure, over-temperature, gas detection, light curtain, or LOTO checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyInterlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyInterlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a safety interlock verification pass or failure for E-stop, over-pressure, over-temperature, gas detection, light curtain, or LOTO checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [failCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interlockType
 * @param {ActionParam.PrimitiveType<"integer">} passCount
 * @param {ActionParam.PrimitiveType<"string">} relayLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyInterlock extends ActionDefinition<verifyInterlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyInterlock';
    description: 'Record a safety interlock verification pass or failure for E-stop, over-pressure, over-temperature, gas detection, light curtain, or LOTO checks.';
    displayName: 'Verify Safety Interlock';
    modifiedEntities: {
      InterlockVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyInterlock.ParamsDefinition;
    rid: 'ri.action.verify-interlock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-interlock';

    signatures: verifyInterlock.Signatures;
  };
  apiName: 'verifyInterlock';
  type: 'action';
  unsanitizedApiName: 'verify-interlock';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyInterlock: verifyInterlock = {
  apiName: 'verifyInterlock',
  type: 'action',
  unsanitizedApiName: 'verify-interlock',
  osdkMetadata: $osdkMetadata,
};
