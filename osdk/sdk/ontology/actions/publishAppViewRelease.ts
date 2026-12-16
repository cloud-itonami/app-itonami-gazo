import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAppViewRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetBundleSize: {
      displayName: 'AssetBundleSize';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isRollbackEligible: {
      displayName: 'IsRollbackEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    releaseStatus: {
      displayName: 'ReleaseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseTag: {
      displayName: 'ReleaseTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    wasmModules: {
      displayName: 'WasmModules';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Publishes a new release of the app view containing compiled Svelte assets and WASM modules.
   */
  export interface Params {
    readonly assetBundleSize: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRollbackEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly releaseStatus: ActionParam.PrimitiveType<'string'>;

    readonly releaseTag: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmModules?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new release of the app view containing compiled Svelte assets and WASM modules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAppViewRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAppViewRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new release of the app view containing compiled Svelte assets and WASM modules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} assetBundleSize
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRollbackEligible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} releaseStatus
 * @param {ActionParam.PrimitiveType<"string">} releaseTag
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wasmModules]
 */
export interface publishAppViewRelease extends ActionDefinition<publishAppViewRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAppViewRelease';
    description: 'Publishes a new release of the app view containing compiled Svelte assets and WASM modules.';
    displayName: 'Publish App View Release';
    modifiedEntities: {
      AppViewRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAppViewRelease.ParamsDefinition;
    rid: 'ri.action.publish-app-view-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-app-view-release';

    signatures: publishAppViewRelease.Signatures;
  };
  apiName: 'publishAppViewRelease';
  type: 'action';
  unsanitizedApiName: 'publish-app-view-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAppViewRelease: publishAppViewRelease = {
  apiName: 'publishAppViewRelease',
  type: 'action',
  unsanitizedApiName: 'publish-app-view-release',
  osdkMetadata: $osdkMetadata,
};
