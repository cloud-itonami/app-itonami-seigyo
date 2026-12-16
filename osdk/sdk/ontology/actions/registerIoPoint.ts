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
    calibrationDue: {
      displayName: 'CalibrationDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    engineeringUnit: {
      displayName: 'EngineeringUnit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pointAddress: {
      displayName: 'PointAddress';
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
    rangeHigh: {
      displayName: 'RangeHigh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rangeLow: {
      displayName: 'RangeLow';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new field-level I/O point into the control layer registry with calibration metadata and signal classification.
   */
  export interface Params {
    readonly calibrationDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engineeringUnit: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pointAddress: ActionParam.PrimitiveType<'string'>;

    readonly pointType: ActionParam.PrimitiveType<'string'>;

    readonly rangeHigh?: ActionParam.PrimitiveType<'double'> | null;

    readonly rangeLow?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new field-level I/O point into the control layer registry with calibration metadata and signal classification.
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
 * Registers a new field-level I/O point into the control layer registry with calibration metadata and signal classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [calibrationDue]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engineeringUnit
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pointAddress
 * @param {ActionParam.PrimitiveType<"string">} pointType
 * @param {ActionParam.PrimitiveType<"double">} [rangeHigh]
 * @param {ActionParam.PrimitiveType<"double">} [rangeLow]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIoPoint extends ActionDefinition<registerIoPoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIoPoint';
    description: 'Registers a new field-level I/O point into the control layer registry with calibration metadata and signal classification.';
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
