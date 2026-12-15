import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDiffusionModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOnnxRuntime: {
      displayName: 'IsOnnxRuntime';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    modelIdentifier: {
      displayName: 'ModelIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parameterCount: {
      displayName: 'ParameterCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new diffusion model into the ontology for use in generation sessions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnnxRuntime: ActionParam.PrimitiveType<'boolean'>;

    readonly modelIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly parameterCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new diffusion model into the ontology for use in generation sessions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDiffusionModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDiffusionModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new diffusion model into the ontology for use in generation sessions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOnnxRuntime
 * @param {ActionParam.PrimitiveType<"string">} modelIdentifier
 * @param {ActionParam.PrimitiveType<"integer">} [parameterCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDiffusionModel extends ActionDefinition<registerDiffusionModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDiffusionModel';
    description: 'Registers a new diffusion model into the ontology for use in generation sessions.';
    displayName: 'Register Diffusion Model';
    modifiedEntities: {
      DiffusionModel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDiffusionModel.ParamsDefinition;
    rid: 'ri.action.register-diffusion-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-diffusion-model';

    signatures: registerDiffusionModel.Signatures;
  };
  apiName: 'registerDiffusionModel';
  type: 'action';
  unsanitizedApiName: 'register-diffusion-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDiffusionModel: registerDiffusionModel = {
  apiName: 'registerDiffusionModel',
  type: 'action',
  unsanitizedApiName: 'register-diffusion-model',
  osdkMetadata: $osdkMetadata,
};
