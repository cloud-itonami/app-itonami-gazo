import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createGazoArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    outputHeight: {
      displayName: 'OutputHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    outputWidth: {
      displayName: 'OutputWidth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    promptText: {
      displayName: 'PromptText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedValue: {
      displayName: 'SeedValue';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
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
   * Creates a new diffusion artifact record from a completed generation run.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outputHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly outputWidth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly promptText: ActionParam.PrimitiveType<'string'>;

    readonly seedValue: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new diffusion artifact record from a completed generation run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createGazoArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createGazoArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new diffusion artifact record from a completed generation run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [outputHeight]
 * @param {ActionParam.PrimitiveType<"integer">} [outputWidth]
 * @param {ActionParam.PrimitiveType<"string">} promptText
 * @param {ActionParam.PrimitiveType<"integer">} seedValue
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createGazoArtifact extends ActionDefinition<createGazoArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createGazoArtifact';
    description: 'Creates a new diffusion artifact record from a completed generation run.';
    displayName: 'Create Gazo Artifact';
    modifiedEntities: {
      GazoArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: createGazoArtifact.ParamsDefinition;
    rid: 'ri.action.create-gazo-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-gazo-artifact';

    signatures: createGazoArtifact.Signatures;
  };
  apiName: 'createGazoArtifact';
  type: 'action';
  unsanitizedApiName: 'create-gazo-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const createGazoArtifact: createGazoArtifact = {
  apiName: 'createGazoArtifact',
  type: 'action',
  unsanitizedApiName: 'create-gazo-artifact',
  osdkMetadata: $osdkMetadata,
};
