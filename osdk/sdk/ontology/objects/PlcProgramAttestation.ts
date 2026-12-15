import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IoPointRegistry } from './IoPointRegistry.js';
import type { SilenSeigyoReview } from './SilenSeigyoReview.js';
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

export namespace PlcProgramAttestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'attestedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'programName'
    | 'reviewId'
    | 'runtimeVersion'
    | 'structuredTextSource'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ioPoints: IoPointRegistry.ObjectSet;
    readonly reviewingRecord: $SingleLinkAccessor<SilenSeigyoReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AttestedAt'
     */
    readonly attestedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramName'
     */
    readonly programName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuntimeVersion'
     */
    readonly runtimeVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StructuredTextSource'
     */
    readonly structuredTextSource: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PlcProgramAttestation, PlcProgramAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlcProgramAttestation.Props = keyof PlcProgramAttestation.Props,
  > = $Osdk.Instance<PlcProgramAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlcProgramAttestation.Props = keyof PlcProgramAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlcProgramAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlcProgramAttestation';
  primaryKeyApiName: 'attestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlcProgramAttestation.ObjectSet;
    props: PlcProgramAttestation.Props;
    linksType: PlcProgramAttestation.Links;
    strictProps: PlcProgramAttestation.StrictProps;
    requiredProps: 'attestationId';
    apiName: 'PlcProgramAttestation';
    description: 'Attestation record for a PLC logic program verified under the seigyo charter, covering OpenPLC L1 runtime and structured text source provenance.';
    displayName: 'PLC Program Attestation';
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
      ioPoints: $ObjectMetadata.Link<IoPointRegistry, true>;
      reviewingRecord: $ObjectMetadata.Link<SilenSeigyoReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestedAt'
       */
      attestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramName'
       */
      programName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuntimeVersion'
       */
      runtimeVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StructuredTextSource'
       */
      structuredTextSource: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PlcProgramAttestation';
    status: 'ACTIVE';
    titleProperty: 'attestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlcProgramAttestation = {
  type: 'object',
  apiName: 'PlcProgramAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlcProgramAttestation',
  },
} satisfies PlcProgramAttestation & { internalDoNotUseMetadata: { rid: string } } as PlcProgramAttestation;
