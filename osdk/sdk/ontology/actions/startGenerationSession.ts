import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startGenerationSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    negativePrompt: {
      displayName: 'NegativePrompt';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seedValue: {
      displayName: 'SeedValue';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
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
   * Initiates a new image generation session using the specified diffusion model and parameters.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly negativePrompt: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly outputWidth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly promptText: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seedValue?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sessionStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new image generation session using the specified diffusion model and parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startGenerationSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startGenerationSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new image generation session using the specified diffusion model and parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} negativePrompt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [outputHeight]
 * @param {ActionParam.PrimitiveType<"integer">} [outputWidth]
 * @param {ActionParam.PrimitiveType<"string">} promptText
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [seedValue]
 * @param {ActionParam.PrimitiveType<"string">} sessionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startGenerationSession extends ActionDefinition<startGenerationSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startGenerationSession';
    description: 'Initiates a new image generation session using the specified diffusion model and parameters.';
    displayName: 'Start Generation Session';
    modifiedEntities: {
      GenerationSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startGenerationSession.ParamsDefinition;
    rid: 'ri.action.start-generation-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-generation-session';

    signatures: startGenerationSession.Signatures;
  };
  apiName: 'startGenerationSession';
  type: 'action';
  unsanitizedApiName: 'start-generation-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startGenerationSession: startGenerationSession = {
  apiName: 'startGenerationSession',
  type: 'action',
  unsanitizedApiName: 'start-generation-session',
  osdkMetadata: $osdkMetadata,
};
