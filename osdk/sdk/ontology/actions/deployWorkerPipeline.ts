import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWorkerPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concurrencyLevel: {
      displayName: 'ConcurrencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isOrtSimd: {
      displayName: 'IsOrtSimd';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memoryLimitMb: {
      displayName: 'MemoryLimitMb';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    workerScript: {
      displayName: 'WorkerScript';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploys or updates a Web Worker pipeline configuration for inference.
   */
  export interface Params {
    readonly concurrencyLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOrtSimd?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memoryLimitMb: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerScript: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys or updates a Web Worker pipeline configuration for inference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWorkerPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWorkerPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys or updates a Web Worker pipeline configuration for inference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} concurrencyLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOrtSimd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"integer">} memoryLimitMb
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerScript
 */
export interface deployWorkerPipeline extends ActionDefinition<deployWorkerPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWorkerPipeline';
    description: 'Deploys or updates a Web Worker pipeline configuration for inference.';
    displayName: 'Deploy Worker Pipeline';
    modifiedEntities: {
      WorkerPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWorkerPipeline.ParamsDefinition;
    rid: 'ri.action.deploy-worker-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-worker-pipeline';

    signatures: deployWorkerPipeline.Signatures;
  };
  apiName: 'deployWorkerPipeline';
  type: 'action';
  unsanitizedApiName: 'deploy-worker-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWorkerPipeline: deployWorkerPipeline = {
  apiName: 'deployWorkerPipeline',
  type: 'action',
  unsanitizedApiName: 'deploy-worker-pipeline',
  osdkMetadata: $osdkMetadata,
};
