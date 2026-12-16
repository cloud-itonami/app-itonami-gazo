import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGazoArtifact = defineObject({
  apiName: "GazoArtifact",
  displayName: "Gazo Artifact",
  pluralDisplayName: "Gazo Artifacts",
  description: "A versioned artifact representing a diffusion model or application bundle managed in the Gazo registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactVersion: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiffusionModel = defineObject({
  apiName: "DiffusionModel",
  displayName: "Diffusion Model",
  pluralDisplayName: "Diffusion Models",
  description: "A registered diffusion model with associated weights, architecture metadata, and inference configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    modelArchitecture: str(),
    parameterCount: int(),
    quantizationLevel: str(),
    inferenceSteps: int(),
    guidanceScale: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationSession = defineObject({
  apiName: "GenerationSession",
  displayName: "Generation Session",
  pluralDisplayName: "Generation Sessions",
  description: "An active or completed image generation session using a diffusion model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStatus: str(),
    promptText: str(),
    negativePrompt: str(),
    seedValue: int(),
    outputWidth: int(),
    outputHeight: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerPipeline = defineObject({
  apiName: "WorkerPipeline",
  displayName: "Worker Pipeline",
  pluralDisplayName: "Worker Pipelines",
  description: "A deployment pipeline for distributing diffusion workers across compute nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    workerCount: int(),
    gpuType: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    lastHealthCheck: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewRelease = defineObject({
  apiName: "AppViewRelease",
  displayName: "App View Release",
  pluralDisplayName: "App View Releases",
  description: "A published release of the Svelte-based app view containing compiled assets and model bundles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseTag: str(),
    releaseStatus: str(),
    assetBundleSize: dbl(),
    wasmModules: int(),
    publishedAt: ts(),
    isRollbackEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModelUsedInSession = defineLink({
  apiName: "modelUsedInSession",
  one: {
    object: objDiffusionModel,
    metadata: {
      apiName: "generationSessions",
      displayName: "generationSessions",
      pluralDisplayName: "generationSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationSession,
    metadata: {
      apiName: "model",
      displayName: "model",
      pluralDisplayName: "model",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionRunsOnPipeline = defineLink({
  apiName: "sessionRunsOnPipeline",
  one: {
    object: objGenerationSession,
    metadata: {
      apiName: "workerPipelines",
      displayName: "workerPipelines",
      pluralDisplayName: "workerPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerPipeline,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineDeploysArtifact = defineLink({
  apiName: "pipelineDeploysArtifact",
  one: {
    object: objWorkerPipeline,
    metadata: {
      apiName: "gazoArtifacts",
      displayName: "gazoArtifacts",
      pluralDisplayName: "gazoArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGazoArtifact,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactIncludedInRelease = defineLink({
  apiName: "artifactIncludedInRelease",
  one: {
    object: objGazoArtifact,
    metadata: {
      apiName: "appViewReleases",
      displayName: "appViewReleases",
      pluralDisplayName: "appViewReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewRelease,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseContainsModel = defineLink({
  apiName: "releaseContainsModel",
  one: {
    object: objAppViewRelease,
    metadata: {
      apiName: "diffusionModels",
      displayName: "diffusionModels",
      pluralDisplayName: "diffusionModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiffusionModel,
    metadata: {
      apiName: "release",
      displayName: "release",
      pluralDisplayName: "release",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gazoDiffusionPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gazoDiffusionPipelineGovernedRecords",
      displayName: "gazoDiffusionPipelineGovernedRecords",
      pluralDisplayName: "gazoDiffusionPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGazoArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "gazoDiffusionPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gazoDiffusionPipelineDomainItems",
      displayName: "gazoDiffusionPipelineDomainItems",
      pluralDisplayName: "gazoDiffusionPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGazoArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDiffusionModel = defineCreateObjectAction({
  objectType: objDiffusionModel,
  apiName: "register-diffusion-model",
  displayName: "Register Diffusion Model",
  description: "Registers a new diffusion model in the Gazo registry with architecture and inference metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    modelArchitecture: reqStr(),
    parameterCount: reqInt(),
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
  description: "Initiates a new image generation session using the specified diffusion model and parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    promptText: reqStr(),
    negativePrompt: reqStr(),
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
  description: "Deploys the worker pipeline to compute nodes and provisions GPU resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    workerCount: reqInt(),
    gpuType: reqStr(),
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
  description: "Publishes a new release of the app view containing compiled Svelte assets and WASM modules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseTag: reqStr(),
    releaseStatus: reqStr(),
    assetBundleSize: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateGazoArtifact = defineCreateObjectAction({
  objectType: objGazoArtifact,
  apiName: "create-gazo-artifact",
  displayName: "Create Gazo Artifact",
  description: "Creates a new versioned artifact in the Gazo registry with validation digest and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactVersion: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
