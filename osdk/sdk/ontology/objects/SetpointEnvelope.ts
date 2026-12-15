import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TelemetryAggregateRecord } from './TelemetryAggregateRecord.js';
import type { InterlockVerificationRecord } from './InterlockVerificationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SetpointEnvelope {
  export type PropertyKeys =
    | 'aggregateId'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSafetyBounded'
    | 'issuedAt'
    | 'maxSetpoint'
    | 'minSetpoint'
    | 'processVariable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly constrainedVerifications: InterlockVerificationRecord.ObjectSet;
    readonly telemetrySource: $SingleLinkAccessor<TelemetryAggregateRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSafetyBounded'
     */
    readonly isSafetyBounded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxSetpoint'
     */
    readonly maxSetpoint: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinSetpoint'
     */
    readonly minSetpoint: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessVariable'
     */
    readonly processVariable: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SetpointEnvelope, SetpointEnvelope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SetpointEnvelope.Props = keyof SetpointEnvelope.Props,
  > = $Osdk.Instance<SetpointEnvelope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SetpointEnvelope.Props = keyof SetpointEnvelope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SetpointEnvelope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SetpointEnvelope';
  primaryKeyApiName: 'envelopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SetpointEnvelope.ObjectSet;
    props: SetpointEnvelope.Props;
    linksType: SetpointEnvelope.Links;
    strictProps: SetpointEnvelope.StrictProps;
    requiredProps: 'envelopeId';
    apiName: 'SetpointEnvelope';
    description: 'Envelope defining acceptable setpoint ranges for a controlled process variable, bounded by safety limits.';
    displayName: 'Setpoint Envelope';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      constrainedVerifications: $ObjectMetadata.Link<InterlockVerificationRecord, true>;
      telemetrySource: $ObjectMetadata.Link<TelemetryAggregateRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'envelopeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSafetyBounded'
       */
      isSafetyBounded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxSetpoint'
       */
      maxSetpoint: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinSetpoint'
       */
      minSetpoint: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessVariable'
       */
      processVariable: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SetpointEnvelope';
    status: 'ACTIVE';
    titleProperty: 'envelopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const SetpointEnvelope = {
  type: 'object',
  apiName: 'SetpointEnvelope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'envelopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SetpointEnvelope',
  },
} satisfies SetpointEnvelope & { internalDoNotUseMetadata: { rid: string } } as SetpointEnvelope;
