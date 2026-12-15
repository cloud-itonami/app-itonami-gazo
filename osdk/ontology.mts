import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gazo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGazoArtifact = defineObject({
  apiName: "GazoArtifact",
  displayName: "Gazo Artifact",
  pluralDisplayName: "Gazo Artifacts",
  description: "A generated diffusion art artifact produced by the Itonami Gazo pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    promptText: str(),
    seedValue: int(),
    outputWidth: int(),
    outputHeight: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiffusionModel = defineObject({
  apiName: "DiffusionModel",
  displayName: "Diffusion Model",
  pluralDisplayName: "Diffusion Models",
  description: "A registered diffusion model available for artifact generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelIdentifier: str(),
    displayName: str(),
    isOnnxRuntime: bool(),
    parameterCount: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationSession = defineObject({
  apiName: "GenerationSession",
  displayName: "Generation Session",
  pluralDisplayName: "Generation Sessions",
  description: "A user-initiated session that orchestrates one or more diffusion generation runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    totalSteps: int(),
    guidanceScale: dbl(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerPipeline = defineObject({
  apiName: "WorkerPipeline",
  displayName: "Worker Pipeline",
  pluralDisplayName: "Worker Pipelines",
  description: "A Web Worker pipeline configuration that executes diffusion inference off the main thread.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerScript: str(),
    concurrencyLevel: int(),
    memoryLimitMb: int(),
    isOrtSimd: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewRelease = defineObject({
  apiName: "AppViewRelease",
  displayName: "App View Release",
  pluralDisplayName: "App View Releases",
  description: "A deployed release of the Svelte-based app view containing bundled assets and model artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseTag: str(),
    bundleHash: str(),
    cssHash: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedByModel = defineLink({
  apiName: "producedByModel",
  one: {
    object: objGazoArtifact,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiffusionModel,
    metadata: {
      apiName: "sourceModel",
      displayName: "sourceModel",
      pluralDisplayName: "sourceModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratedInSession = defineLink({
  apiName: "generatedInSession",
  one: {
    object: objGazoArtifact,
    metadata: {
      apiName: "sessionArtifacts",
      displayName: "sessionArtifacts",
      pluralDisplayName: "sessionArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationSession,
    metadata: {
      apiName: "originSession",
      displayName: "originSession",
      pluralDisplayName: "originSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedByPipeline = defineLink({
  apiName: "executedByPipeline",
  one: {
    object: objGenerationSession,
    metadata: {
      apiName: "pipelineSessions",
      displayName: "pipelineSessions",
      pluralDisplayName: "pipelineSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerPipeline,
    metadata: {
      apiName: "executionPipeline",
      displayName: "executionPipeline",
      pluralDisplayName: "executionPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShippedInRelease = defineLink({
  apiName: "shippedInRelease",
  one: {
    object: objWorkerPipeline,
    metadata: {
      apiName: "releasePipelines",
      displayName: "releasePipelines",
      pluralDisplayName: "releasePipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewRelease,
    metadata: {
      apiName: "containingRelease",
      displayName: "containingRelease",
      pluralDisplayName: "containingRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencedByModel = defineLink({
  apiName: "referencedByModel",
  one: {
    object: objAppViewRelease,
    metadata: {
      apiName: "releaseModels",
      displayName: "releaseModels",
      pluralDisplayName: "releaseModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiffusionModel,
    metadata: {
      apiName: "referencingRelease",
      displayName: "referencingRelease",
      pluralDisplayName: "referencingRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateGazoArtifact = defineCreateObjectAction({
  objectType: objGazoArtifact,
  apiName: "create-gazo-artifact",
  displayName: "Create Gazo Artifact",
  description: "Creates a new diffusion artifact record from a completed generation run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    promptText: reqStr(),
    seedValue: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDiffusionModel = defineCreateObjectAction({
  objectType: objDiffusionModel,
  apiName: "register-diffusion-model",
  displayName: "Register Diffusion Model",
  description: "Registers a new diffusion model into the ontology for use in generation sessions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelIdentifier: reqStr(),
    displayName: reqStr(),
    isOnnxRuntime: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartGenerationSession = defineCreateObjectAction({
  objectType: objGenerationSession,
  apiName: "start-generation-session",
  displayName: "Start Generation Session",
  description: "Initiates a new diffusion generation session with specified parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    totalSteps: reqInt(),
    guidanceScale: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerPipeline = defineCreateObjectAction({
  objectType: objWorkerPipeline,
  apiName: "deploy-worker-pipeline",
  displayName: "Deploy Worker Pipeline",
  description: "Deploys or updates a Web Worker pipeline configuration for inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerScript: reqStr(),
    concurrencyLevel: reqInt(),
    memoryLimitMb: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAppViewRelease = defineCreateObjectAction({
  objectType: objAppViewRelease,
  apiName: "publish-app-view-release",
  displayName: "Publish App View Release",
  description: "Marks an app view release as published and available to users.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseTag: reqStr(),
    bundleHash: reqStr(),
    cssHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
