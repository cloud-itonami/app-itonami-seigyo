import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlcProgramAttestation } from './PlcProgramAttestation.js';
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

export namespace IoPointRegistry {
  export type PropertyKeys =
    | 'address'
    | 'attestationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHardwired'
    | 'pointId'
    | 'pointName'
    | 'pointType'
    | 'registeredAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly attestingProgram: $SingleLinkAccessor<PlcProgramAttestation>;
    readonly verifyingRecord: $SingleLinkAccessor<InterlockVerificationRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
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
     *   display name: 'IsHardwired'
     */
    readonly isHardwired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PointId'
     */
    readonly pointId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PointName'
     */
    readonly pointName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PointType'
     */
    readonly pointType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IoPointRegistry, IoPointRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IoPointRegistry.Props = keyof IoPointRegistry.Props,
  > = $Osdk.Instance<IoPointRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IoPointRegistry.Props = keyof IoPointRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IoPointRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IoPointRegistry';
  primaryKeyApiName: 'pointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IoPointRegistry.ObjectSet;
    props: IoPointRegistry.Props;
    linksType: IoPointRegistry.Links;
    strictProps: IoPointRegistry.StrictProps;
    requiredProps: 'pointId';
    apiName: 'IoPointRegistry';
    description: 'Registry of field-level I/O points across the control layer, mapping physical sensors and actuators to logical addresses.';
    displayName: 'I/O Point Registry';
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
      attestingProgram: $ObjectMetadata.Link<PlcProgramAttestation, false>;
      verifyingRecord: $ObjectMetadata.Link<InterlockVerificationRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsHardwired'
       */
      isHardwired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PointId'
       */
      pointId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PointName'
       */
      pointName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PointType'
       */
      pointType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IoPointRegistry';
    status: 'ACTIVE';
    titleProperty: 'pointId';
    type: 'object';
    visibility: undefined;
  };
}

export const IoPointRegistry = {
  type: 'object',
  apiName: 'IoPointRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IoPointRegistry',
  },
} satisfies IoPointRegistry & { internalDoNotUseMetadata: { rid: string } } as IoPointRegistry;
