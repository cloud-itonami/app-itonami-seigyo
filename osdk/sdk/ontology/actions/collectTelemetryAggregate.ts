import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace collectTelemetryAggregate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateWindowEnd: {
      displayName: 'AggregateWindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    aggregateWindowStart: {
      displayName: 'AggregateWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    alarmEventCount: {
      displayName: 'AlarmEventCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    meanValue: {
      displayName: 'MeanValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stdDeviation: {
      displayName: 'StdDeviation';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Aggregates telemetry samples from registered I/O points into a time-windowed record for monitoring and analysis.
   */
  export interface Params {
    readonly aggregateWindowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly aggregateWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly alarmEventCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meanValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleCount: ActionParam.PrimitiveType<'integer'>;

    readonly stdDeviation?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates telemetry samples from registered I/O points into a time-windowed record for monitoring and analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: collectTelemetryAggregate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<collectTelemetryAggregate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates telemetry samples from registered I/O points into a time-windowed record for monitoring and analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} aggregateWindowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} aggregateWindowStart
 * @param {ActionParam.PrimitiveType<"integer">} [alarmEventCount]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [meanValue]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sampleCount
 * @param {ActionParam.PrimitiveType<"double">} [stdDeviation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectTelemetryAggregate extends ActionDefinition<collectTelemetryAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectTelemetryAggregate';
    description: 'Aggregates telemetry samples from registered I/O points into a time-windowed record for monitoring and analysis.';
    displayName: 'Collect Telemetry Aggregate';
    modifiedEntities: {
      TelemetryAggregateRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: collectTelemetryAggregate.ParamsDefinition;
    rid: 'ri.action.collect-telemetry-aggregate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'collect-telemetry-aggregate';

    signatures: collectTelemetryAggregate.Signatures;
  };
  apiName: 'collectTelemetryAggregate';
  type: 'action';
  unsanitizedApiName: 'collect-telemetry-aggregate';
  osdkMetadata: typeof $osdkMetadata;
}

export const collectTelemetryAggregate: collectTelemetryAggregate = {
  apiName: 'collectTelemetryAggregate',
  type: 'action',
  unsanitizedApiName: 'collect-telemetry-aggregate',
  osdkMetadata: $osdkMetadata,
};
