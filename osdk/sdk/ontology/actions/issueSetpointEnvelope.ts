import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSetpointEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSafetyBounded: {
      displayName: 'IsSafetyBounded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxSetpoint: {
      displayName: 'MaxSetpoint';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minSetpoint: {
      displayName: 'MinSetpoint';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    processVariable: {
      displayName: 'ProcessVariable';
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
   * Issue a new setpoint envelope defining acceptable process variable ranges bounded by hardwired safety limits.
   */
  export interface Params {
    readonly aggregateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyBounded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxSetpoint: ActionParam.PrimitiveType<'double'>;

    readonly minSetpoint: ActionParam.PrimitiveType<'double'>;

    readonly processVariable: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a new setpoint envelope defining acceptable process variable ranges bounded by hardwired safety limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSetpointEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSetpointEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a new setpoint envelope defining acceptable process variable ranges bounded by hardwired safety limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [aggregateId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyBounded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"double">} maxSetpoint
 * @param {ActionParam.PrimitiveType<"double">} minSetpoint
 * @param {ActionParam.PrimitiveType<"string">} processVariable
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueSetpointEnvelope extends ActionDefinition<issueSetpointEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSetpointEnvelope';
    description: 'Issue a new setpoint envelope defining acceptable process variable ranges bounded by hardwired safety limits.';
    displayName: 'Issue Setpoint Envelope';
    modifiedEntities: {
      SetpointEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSetpointEnvelope.ParamsDefinition;
    rid: 'ri.action.issue-setpoint-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-setpoint-envelope';

    signatures: issueSetpointEnvelope.Signatures;
  };
  apiName: 'issueSetpointEnvelope';
  type: 'action';
  unsanitizedApiName: 'issue-setpoint-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSetpointEnvelope: issueSetpointEnvelope = {
  apiName: 'issueSetpointEnvelope',
  type: 'action',
  unsanitizedApiName: 'issue-setpoint-envelope',
  osdkMetadata: $osdkMetadata,
};
