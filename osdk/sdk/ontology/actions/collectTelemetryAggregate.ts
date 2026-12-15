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
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectedAt: {
      displayName: 'CollectedAt';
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
    meanValue: {
      displayName: 'MeanValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceSystem: {
      displayName: 'SourceSystem';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Aggregate telemetry samples from OpenPLC, FUXA, RapidSCADA, or OPC-UA sources into a single monitoring record.
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meanValue: ActionParam.PrimitiveType<'double'>;

    readonly sampleCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceSystem: ActionParam.PrimitiveType<'string'>;

    readonly stdDeviation?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregate telemetry samples from OpenPLC, FUXA, RapidSCADA, or OPC-UA sources into a single monitoring record.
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
 * Aggregate telemetry samples from OpenPLC, FUXA, RapidSCADA, or OPC-UA sources into a single monitoring record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} meanValue
 * @param {ActionParam.PrimitiveType<"integer">} sampleCount
 * @param {ActionParam.PrimitiveType<"string">} sourceSystem
 * @param {ActionParam.PrimitiveType<"double">} [stdDeviation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectTelemetryAggregate extends ActionDefinition<collectTelemetryAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectTelemetryAggregate';
    description: 'Aggregate telemetry samples from OpenPLC, FUXA, RapidSCADA, or OPC-UA sources into a single monitoring record.';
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
