import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIoPoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    address: {
      displayName: 'Address';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationId: {
      displayName: 'AttestationId';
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
    isHardwired: {
      displayName: 'IsHardwired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pointId: {
      displayName: 'PointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pointName: {
      displayName: 'PointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pointType: {
      displayName: 'PointType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Register a new field-level I/O point with its logical address, type classification, and hardwired safety relay status.
   */
  export interface Params {
    readonly address: ActionParam.PrimitiveType<'string'>;

    readonly attestationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardwired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pointId: ActionParam.PrimitiveType<'string'>;

    readonly pointName: ActionParam.PrimitiveType<'string'>;

    readonly pointType: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new field-level I/O point with its logical address, type classification, and hardwired safety relay status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIoPoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIoPoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new field-level I/O point with its logical address, type classification, and hardwired safety relay status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} address
 * @param {ActionParam.PrimitiveType<"string">} [attestationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHardwired]
 * @param {ActionParam.PrimitiveType<"string">} pointId
 * @param {ActionParam.PrimitiveType<"string">} pointName
 * @param {ActionParam.PrimitiveType<"string">} pointType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 */
export interface registerIoPoint extends ActionDefinition<registerIoPoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIoPoint';
    description: 'Register a new field-level I/O point with its logical address, type classification, and hardwired safety relay status.';
    displayName: 'Register I/O Point';
    modifiedEntities: {
      IoPointRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIoPoint.ParamsDefinition;
    rid: 'ri.action.register-io-point';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-io-point';

    signatures: registerIoPoint.Signatures;
  };
  apiName: 'registerIoPoint';
  type: 'action';
  unsanitizedApiName: 'register-io-point';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIoPoint: registerIoPoint = {
  apiName: 'registerIoPoint',
  type: 'action',
  unsanitizedApiName: 'register-io-point',
  osdkMetadata: $osdkMetadata,
};
